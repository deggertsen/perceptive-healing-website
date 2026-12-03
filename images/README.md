# Image pipeline

Source photos of Melissa live outside the repo (`/Users/deggertsen/Downloads/Photos-1-001`, ~10MB JPGs each). Never commit originals.

Plan (to run once design/branding picks final placements):

1. Downscale to the largest displayed size (x2 for retina), e.g. hero ≤1920px wide, cards ≤800px.
2. Convert to AVIF + WebP fallback, quality ~80; keep JPEG fallback for safety.
3. Strip EXIF/GPS metadata before publish (privacy).
4. Use `<picture>` with explicit `width`/`height` to avoid layout shift.

Tooling available on this Mac: `sips` (native), ImageMagick / `cwebp` / `avifenc` if present (verify before scripting).
