# Red UI Kit design rules

Red UI Kit is a copy-paste component library for Blood apps, drawn with `pkg/ui`. These rules keep every component looking like part of one set.

## Shape: the drop

Every control and card has three round corners and one tight one, bottom left. Use `reduikit.drop(r)` and never set the corners by hand.

| Use | Constant | Radius |
|---|---|---|
| Tags and badges | `R_TAG` | 7 |
| Buttons and inputs | `R_CONTROL` | 11 |
| Cards | `R_CARD` | 20 |
| Sheets and large panels | `R_PANEL` | 26 |

`chat_bubble` turns the tight corner towards the sender. `drop_rating` stands the shape upright.

## Depth: tone, not outlines

Surfaces step through `sunken`, `bg`, `surface`, `raised` and `selected`. Cards have no border. Use `reduikit.edge(p)` for a surface outline, so it appears only in High contrast. Inputs and unselected choices keep a visible border.

## Colour

Use `accent` for the main action, the current item and the measured value. Text and icons on an accent fill always use `on_accent`, never white or `bg`. Red text and thin marks on a surface use `accent_ink`, which is light enough to read.

`spark` (marigold) and `cool` (sky) are bright second and third fills for charts, art and motion. Never use them for text.

| Pack | Mode | Background | Accent | Character |
|---|---|---|---|---|
| `Safelight` | Dark | `#0d0002` | `#d00a17` | Blood red on near-black. The default. |
| `Paper` | Light | `#fff7f6` | `#c4000f` | Rose-tinted daylight with cherry ink. |
| `Graphite` | Dark | `#17181a` | `#d8141f` | Neutral grey for dense developer tools. |
| `Rosewood` | Dark | `#21120d` | `#cf2a18` | Warm brown with a fired-orange red. |
| `HighContrast` | Dark | `#000000` | `#ff3b3b` | Black, white and 2pt outlines for accessibility. |
| `Midnight` | Dark | `#0d1230` | `#d61440` | Deep indigo with a coral red. |

Body, muted and status text meet 4.5:1 on `surface` and `raised` in every pack.

## Type

Semibold for titles, values and actions; medium for labels; regular for reading. Sentence case everywhere. Monospace is for code only.

## Motion

Springs answer an action: a bar growing, a plate sliding, a fill changing. Loaders, backdrops and 3D pieces take the time in seconds and draw one frame, with the shared helpers in `src/fx.blood`. The caller owns the clock, so motion can be paused, tested or turned off.

## Numbers from outside

Clamp every incoming number with `reduikit.unit` or an explicit range. Components must render with empty lists, NaN and narrow windows, and the tests check this.
