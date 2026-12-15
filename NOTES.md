# Notes — Deny Everything: The Golden Retriever Sofa Cushion Contest

## The gag

A golden retriever sits bolt upright in the exact center of a teal sofa whose
cushion has clearly just exploded — white fluff erupting in a halo behind it,
torn fabric flaps hanging off the seat, drifts of stuffing on the arms and
floor. The dog is not sorry. One front paw is raised in a dismissive,
almost oath-like "not me" gesture, and the half-lidded side-eye and smug
little smile say the cushion did this to itself. The comedy is the gap
between total destruction and total composure: the calmest animal in the
room is sitting on the evidence.

## Variants considered

Three square editorial-cartoon variants were generated (bold ink outlines,
limited punchy palette: teal sofa, warm cream wall, golden dog, white fluff)
and compared against the judge criteria:

- **Variant A — the throne of denial (chosen).** Frontal staging, dog
  dead-center and upright on the burst cushion, paw raised, smug side-eye,
  fluff halo, torn seam and fabric flaps, fluff drifts on floor and arms.
- **Variant B — the fluff wig.** Closer crop, chin high, eyes closed in
  blissful denial, a blob of fluff perched on the head like a crown, fluff
  stuck to chest and paws. Very charming, but the sofa reads less clearly
  and the "exploded cushion" story is softer — cute first, gag second.
- **Variant C — the caption.** Wider scene, dog centered in a snowdrift of
  fluff covering sofa and floor, deadpan stare, hand-lettered caption
  "IT WAS LIKE THAT WHEN I GOT HERE." (spelling verified perfect). Funny,
  but the dog looks more guilty-sad than proud, it sits smaller in frame,
  and the caption does work the picture should do itself.

## Why variant A wins

- **Proud dog in exploded fluff, calm denial:** the upright throne pose plus
  raised paw is pure, unshakeable denial — the brief in one gesture.
- **Comedic clarity at a glance:** dog, sofa, explosion, denial — all four
  read instantly, even at thumbnail size.
- **Expressive charm:** half-lidded side-eye and smug smile nail the
  smug-innocence register; the raised paw adds defiance.
- **One-frame storytelling:** burst seam, hanging fabric flaps, airborne
  fluff puffs with motion lines, and drifts on arms and floor show the
  before/after without a caption.
- **Editorial cartoon craft:** bold readable shapes, strong centered
  staging, a tight four-color palette, confident ink line work. No detail
  is there just for its own sake.

## How the asset was produced and verified

The chosen variant was generated at 1600×1600, then resized to 1024×1024
(Lanczos) with Python PIL and palette-quantized to 256 colors — a natural
fit for flat cartoon color — and saved as a true PNG. Final asset:
**1024×1024 px, 474,737 bytes** (limit 1,048,576), verified with `file`
(PNG image data, 1024×1024, 8-bit colormap) and visually re-checked after
quantization: no banding or quality loss visible. (A full-color PNG was
1,195,934 bytes — over the gate — hence the palette step.)

## How to run

```sh
node main.ts            # writes /output/entry.png
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # or choose the output dir
```

`main.ts` copies the bundled `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`), creating the directory if needed. It validates PNG/JPEG
magic bytes and the 1 MiB limit before copying, verifies the written byte
count afterwards, and logs the result. No network, no dependencies,
deterministic.
