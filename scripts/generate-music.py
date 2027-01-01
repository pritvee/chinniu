"""Generate an original, softly plucked instrumental loop. No external recordings."""
import math, wave, random
from array import array
from pathlib import Path
rate = 22050
duration = 24
samples = [0.0] * (rate * duration)
rng = random.Random(18)
def note(midi, start, length, gain):
    freq = 440 * 2 ** ((midi - 69) / 12)
    count = int(length * rate)
    offset = int(start * rate)
    for j in range(count):
        t = j / rate
        attack = min(1, t / .018)
        tail = min(1, (length-t) / .18)
        env = attack * tail * math.exp(-1.65*t)
        phase = 2*math.pi*freq*t
        value = (math.sin(phase) + .32*math.sin(2*phase)*math.exp(-1.5*t)
                 + .13*math.sin(3*phase)*math.exp(-2.5*t)
                 + .05*math.sin(4.01*phase)*math.exp(-3*t)) * env * gain
        samples[(offset+j) % len(samples)] += value
chords = [[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59],
          [48,55,60,64],[40,47,55,60],[41,48,53,60],[43,50,55,62]]
for bar, chord in enumerate(chords):
    base = bar * 3
    note(chord[0], base, 2.8, .14)
    for k, idx in enumerate([1,2,3,2,1,3]):
        note(chord[idx], base + k*.48, 1.5, .085)
    note(chord[3]+12, base + 1.45, 1.8, .055)
peak = max(abs(x) for x in samples)
pcm = array('h', (int(max(-1,min(1,x/peak*.75))*32767) for x in samples))
out = Path(__file__).resolve().parents[1] / 'public/music/romantic-music.wav'
with wave.open(str(out), 'wb') as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(rate)
    f.writeframes(pcm.tobytes())

