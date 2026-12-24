"""The voice-over of the redesigns: one clip per caption, spoken by MiniMax.

  ( set -a; source ~/jim-skills/.secrets/letpot-film-minimax.env; set +a; npm run voice )
  … npm run voice -- principles/alignment     only the redesigns of these files
  … npm run voice -- --again 1a2b3c4d.mp3     record these clips once more (paid again)

What is said is what the player shows, or a step's `say` where the caption has something that can't be read aloud
(docs/AUTHORING.md). words.mjs reads the lines through the pages' own modules and names each clip after its words, so
only new or changed lines are paid for; clips no line asks for any more are deleted. The voice is VOICE in
src/lab/voice.ts, the synthesizer the series' own (jim-learn's films/minimax.py).

Writes public/voice/<clip>.mp3, 48 kbps mono: silence trimmed off both ends, all within a LU or so of each other
(-16 LUFS before the limiter, about -17 after). The recordings as they came are kept in .cache/voice.
"""
import json, os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CACHE = os.path.join(ROOT, ".cache", "voice")
OUT = os.path.join(ROOT, "public", "voice")
sys.path.insert(0, os.path.join(ROOT, "node_modules", "jim-learn", "dist", "kit", "films"))
import minimax  # noqa: E402

VOICE = re.search(r'export const VOICE = "(.+)"', open(os.path.join(ROOT, "src", "lab", "voice.ts"), encoding="utf-8").read()).group(1)
LUFS = -16
AT_ONCE = 3


def ffmpeg(*args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *args], check=True, capture_output=True, text=True).stderr


def record(said, path):
    """One line from MiniMax, waiting its turn when the service says there were too many."""
    for wait in (30, 30, 60, 60, None):
        try:
            return minimax.synth(said, VOICE, path)
        except SystemExit as e:
            if wait is None or not re.search(r"status 1002|HTTP 429|HTTP 5|network", str(e)):
                raise RuntimeError(str(e)) from None
            print(f"  {e}; again in {wait} s", flush=True)
            time.sleep(wait)


TRIM = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence={}"


def finish(raw, out):
    """Trims both ends, sets the level with one fixed gain (nothing pumps inside a sentence)."""
    trim = f"{TRIM.format(0.05)},areverse,{TRIM.format(0.15)},areverse"
    loud = float(re.findall(r"I:\s*(-?[\d.]+) LUFS", ffmpeg("-i", raw, "-af", f"{trim},ebur128", "-f", "null", "-"))[-1])
    ffmpeg("-i", raw, "-af", f"{trim},volume={LUFS - loud:.2f}dB,alimiter=limit=0.84:level=false", "-ar", "44100", "-ac", "1", "-b:a", "48k", "-map_metadata", "-1", out)


def one(line):
    raw, out = os.path.join(CACHE, line["clip"]), os.path.join(OUT, line["clip"])
    if not os.path.exists(raw):
        seconds = record(line["said"], raw + ".part")
        os.replace(raw + ".part", raw)
        print(f"  {line['file']} {line['at']}  {line['clip']}  {seconds:.1f} s", flush=True)
        finish(raw, out)
    elif not os.path.exists(out):
        finish(raw, out)


if __name__ == "__main__":
    words = json.loads(subprocess.run(["node", "scripts/voice/words.mjs"], cwd=ROOT, check=True, capture_output=True, text=True).stdout)
    os.makedirs(CACHE, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    args = sys.argv[1:]
    if args[:1] == ["--again"]:
        todo = [w for w in words if w["clip"] in args[1:]]
        for w in todo:
            for d in (CACHE, OUT):
                if os.path.exists(os.path.join(d, w["clip"])):
                    os.remove(os.path.join(d, w["clip"]))
    else:
        todo = [w for w in words if not args or w["file"] in args]
    failed = 0
    with ThreadPoolExecutor(AT_ONCE) as pool:
        for w, job in [(w, pool.submit(one, w)) for w in todo]:
            try:
                job.result()
            except Exception as e:
                failed += 1
                print(f"! {w['file']} {w['at']}: {e}", flush=True)
    wanted = {w["clip"] for w in words}
    for f in os.listdir(OUT):
        if f not in wanted:
            os.remove(os.path.join(OUT, f))
    have = [f for f in os.listdir(OUT) if f in wanted]
    print(f"{len(have)} of {len(wanted)} clips, {sum(os.path.getsize(os.path.join(OUT, f)) for f in have) / 1e6:.1f} MB")
    sys.exit(1 if failed else 0)
