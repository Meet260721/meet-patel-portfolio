# Brag plan: Meet Patel, Data Engineer (portfolio)

**Format:** square 1080×1080, 30 fps, 20.0 s (600 frames). **Tone:** polished (serious, elegant, long holds, soft fades).

## Answers
- **What is it:** Meet Patel's portfolio, a data engineer's site with an AI assistant that answers questions from his profile.
- **For whom:** hiring managers and recruiters looking for a data engineer (Snowflake, Databricks, AWS).
- **What sets it apart:** measured results right up front (~40/30/20%), plus "Ask about Meet", an assistant grounded only in profile.ts.
- **Strongest claim:** "~40% faster warehouse queries", and the CFPB lakehouse with 17M+ records.
- **Visual hook:** a data packet flowing along a pipeline, with "Raw data in. Analytics-ready out." (his own tagline idea).
- **Real UI:** hero (photo ring, availability pill, gradient title + caret), About highlight cards, core-stack logos, the chat panel.
- **Share caption:** "Raw data in, analytics-ready out: my portfolio, now with an AI assistant that answers from my real experience."

## Angle
The site behaves like a pipeline: raw data in, a clean profile out. Every highlight is a real, measurable output.

## Identity
Dark theme tokens from globals.css: bg #070b14, surface #0d1422, fg #e6ebf3, muted #9aa6b8, accent #22d3ee → accent-2 #a78bfa.
Fonts: Space Grotesk (display), Geist (body), JetBrains Mono (labels). Hero grid, aurora and pipe packets are the site's own background.

## Music
96 BPM (beat 0.625 s, bar 2.5 s), A minor, Am9 → Fmaj7 → Cmaj7 → G6. Soft pad + sub bass from bar 1; soft kick/hat enter at the reveal.
Every cut lands on a beat. SFX share the key (A-minor pentatonic chimes, filtered-noise swells) and sit under the music.

## Storyboard (each start is on a beat)
| # | Time | Beats | Scene | Text (read time) |
|---|---|---|---|---|
| 1 Hook | 0.00–2.50 | 4 | Grid + aurora, a pipeline line with cyan/violet packets; mono `raw → bronze → silver → gold` labels | "Raw data in." (0.1 s) · "Analytics-ready out." (1.25 s), held to 2.5 |
| 2 Reveal | 2.50–8.125 | 9 | Real hero: photo with gradient ring, "Open to Data Engineer roles" pill, **Meet Patel**, gradient "Data Engineer" + blinking caret, tagline. Slow push-in. | tagline on screen ~4.7 s |
| 3 Proof | 8.125–11.875 | 6 | The About highlight cards land on beats and count up: ~40% / ~30% / ~20%. Core-stack logo row below. | 3-word labels, ≥2.2 s each |
| 4 Assistant | 11.875–17.50 | 9 | "Ask about Meet" chat panel: question types in, sends, thinking dots, answer lands. | Q: "What has Meet built on Databricks?" A: "The CFPB Complaints Lakehouse: 17M+ records, refreshed daily on Delta Lake." (held 3.4 s) |
| 5 Outro | 17.50–20.00 | 4 | Name + title, "Open to new roles", live URL, "Ask about Meet" button | ~2.3 s hold |

Transitions dip through the background (old out over 0.3 s, then new in), with no muddy crossfades.

## Privacy
No email or phone on screen. The chat answer is illustrative UI text built only from facts in profile.ts (the project's 17M+ records, daily loads, Delta Lake).
The URL shown is the public live site from the README.
