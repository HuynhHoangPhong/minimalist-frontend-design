# Contrast Rules — WCAG Compliance

Rules for checking and auto-adjusting color contrast. Applies to the
USER-SUPPLIED ACCENT color — the fixed black/white background and text
tokens in `design-tokens.md` are already guaranteed to pass, no need to
re-check those.

## 1. Required thresholds (WCAG 2.1 AA)

| Content type | Minimum ratio |
|---|---|
| Normal text (below 18pt / below 14pt bold) on background | 4.5 : 1 |
| Large text (18pt+, or 14pt bold+) on background | 3 : 1 |
| Icons and functionally meaningful borders (not purely decorative) on background | 3 : 1 |

## 2. Formula (relative luminance → contrast ratio)

Step 1 — for each color channel (R, G, B, 0-255), normalize and
linearize:

```
c = channel_value / 255
c_lin = c / 12.92                          if c <= 0.03928
c_lin = ((c + 0.055) / 1.055) ^ 2.4         if c > 0.03928
```

Step 2 — compute relative luminance:

```
L = 0.2126 * R_lin + 0.7152 * G_lin + 0.0722 * B_lin
```

Step 3 — compute the contrast ratio between two colors (L1 = the
lighter color, L2 = the darker color):

```
contrast_ratio = (L1 + 0.05) / (L2 + 0.05)
```

## 3. Required procedure when receiving an accent color from the user

1. Compute `contrast_ratio` between the accent and the background
   (white or black, depending on the chosen theme).
2. If the accent is used as a text BACKGROUND (e.g. a primary button
   with white/black text on it) — also check contrast between the
   accent and that text color.
3. If it meets the threshold in section 1 → use the accent as-is, no
   changes.
4. If it does NOT meet the threshold → auto-adjust the accent's
   lightness (in HSL space) in 5% steps until it passes:
   - On a light background (light theme): decrease lightness
     (darken the accent)
   - On a dark background (dark theme): increase lightness
     (lighten the accent)
   - Keep hue and saturation unchanged, only adjust lightness — so the
     accent stays the same "color family" the user chose, just a
     different shade.
5. Cap the adjustment at 40% lightness change. If it still doesn't
   meet the threshold after the maximum adjustment → stop, tell the
   user this color can't be auto-fixed to pass, and suggest picking a
   different one.

## 4. Logging adjustments (mandatory)

Every auto-adjustment MUST be logged in `design-progress.md` using the
compressed format (see SKILL.md), e.g.:

```
accent: #EA580C (source: #FDBA74, +auto-darken 15% to reach 4.5:1 on white)
```

Don't write a long explanation — just source value → final value →
adjustment % → which threshold it now meets.
