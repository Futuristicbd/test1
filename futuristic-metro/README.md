# Futuristic BD — Metro "Web" Reel Recreation

A rebrand/recreation of the viral vertical reel *"Kochi Metro is blocked by Spidey"*
(original design by @vijay.raj.designer), re-skinned end‑to‑end with **Futuristic BD**
branding while preserving the original cinematic footage and motion ("similar looks").

## Deliverable

- **`futuristic_bd_metro.mp4`** — final recreated reel (720×1280, 30 fps, ~5.4 s, with audio).

## Source video analysis

| Property | Value |
|---|---|
| Resolution | 720 × 1280 (vertical 9:16) |
| Duration | 5.48 s |
| Frame rate | 30 fps (162 frames) |
| Video codec | H.264 |
| Audio | AAC, stereo, 44.1 kHz (cinematic sting) |

**Scene / structure.** A teal Kochi Metro train sits on an elevated viaduct, cocooned in
giant Spider‑Man webs. The camera starts *inside an office* (silhouetted people filming
through a window), pushes out through the glass toward the train, orbits the web‑wrapped
train front, and ends on an extreme close‑up of the webbing.

**Motion beats**

| Time | Beat |
|---|---|
| 0.0–1.8 s | Interior POV, train small in the distance through the window |
| 1.8–2.4 s | Camera flies out through the glass toward the train |
| 2.4–3.8 s | Hero: web‑wrapped train **front** fills the frame (stable) |
| 3.8–5.0 s | Orbit to the side / along the viaduct |
| 5.0–5.5 s | Extreme close‑up of the web cocoon |

**Original graphic overlays (all replaced):** top‑left "SPIDEY‑SENSE KOCHI®"; top‑right
"VCS / Vijay Raj Designer" watermark; bottom headline "KOCHI METRO IS BLOCKED! / BY SPIDEY.
/ Kochi stands with spidey"; bottom‑right "@vijay.raj.designer".

## What the recreation changes

The original footage and camera move are kept for identical look and feel; every piece of
branding is swapped for Futuristic BD:

- **Top‑left** — Futuristic flame logo + `FUTURISTIC` wordmark (serif).
- **Top‑right** — `FUTURISTIC BD` watermark with flame mark.
- **On the train** — a `FUTURISTIC BD` flame **decal on the train nose** (above the metro
  emblem), enabled only during the stable front‑facing hero window (2.45–3.9 s) with alpha
  fades so it tracks the train and reads as painted livery.
- **Bottom headline** — kicker `THE FUTURE OF TRANSIT`, big two‑line `FUTURISTIC / BD.`
  (cyan + white), tagline `Kochi Metro, reimagined by Futuristic BD`, handle `@futuristicbd`.
- Cinematic top/bottom scrims fully cover the original baked‑in text.

**Brand palette:** navy `#164A6B`, cream `#EFE9E0`, cyan accent `#3FCDE8`.

## Frames

- `frames/original_first_frame.png`, `frames/original_last_frame.png` — original.
- `frames/recreated_first_frame.png`, `frames/recreated_hero_frame.png`,
  `frames/recreated_last_frame.png` — recreated.

## Assets

- `assets/logo_flame.svg` — reconstructed Futuristic flame mark (vector).
- `assets/logo_flame_navy|white|cream.png`, `assets/logo_full_navy|cream.png` — logo lockups.
- `assets/overlay_frame.png` — the full 720×1280 branding overlay (scrims + all text).
- `assets/nose_badge.png` — the train‑nose `FUTURISTIC BD` decal.

## How it was rebuilt

1. Probe + frame extraction with **ffmpeg**; storyboard montage to map the motion.
2. Reconstruct the Futuristic flame logo as **SVG**, rasterize with **cairosvg**; build all
   text overlays with **Pillow**.
3. Composite the persistent overlay on every frame and the nose decal over the hero window
   with **ffmpeg**, keeping the original audio; export H.264.

> The flame logo here is a faithful hand‑rebuilt vector approximation. For pixel‑exact brand
> fidelity, drop the official Futuristic logo PNGs into `assets/` and re‑run the overlay build.
