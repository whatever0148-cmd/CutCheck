# CutCheck

[Watch the captioned walkthrough](https://whatever0148-cmd.github.io/CutCheck/demo.mp4) · [Open the live demo](https://whatever0148-cmd.github.io/CutCheck/)

An offline measuring check for a rectangular gathered skirt. The example starts with two hypothetical readings. No account, installation, network connection or server is needed.

1. Open index.html in a browser.
2. Click Clear all and choose cm or in.
3. Enter both measurements for each landmark. The second column represents the target you want to check.
4. Inspect the panel dimensions, shown as width × height. Green shows the original cut. The dashed outline shows the target. Orange marks missing cloth.
5. Adjust the reuse slider to compare disposal scenarios. Repeat any conflicting measurement before cutting.

Switching units converts the existing numbers. Calculations use centimetres internally. One inch equals 2.54 cm. The area display uses square metres or square feet. Inputs are held in page memory. The sample reset restores measurements and preserves the chosen unit and reuse setting.

## Verify

From this directory with Node installed, run `node test.js`. Only built in modules are used. Tests exercise geometry, invalid values, mixed dimension changes, display conversion and page handlers with a minimal simulated document. The published unit toggle was checked in Chrome.

## Scope and limitations

The design uses two identical gathered panels and one folded waistband with a side opening. Each main panel is 0.65 times hip circumference plus 3 cm wide and skirt length plus 5 cm tall. The band is waist plus 6 cm wide and 10 cm tall. The page explains the allowances. Input ranges in cm are 40 to 200 for waist, 50 to 220 for hips and 20 to 140 for length. These are model limits. They do not establish fit.

Each piece keeps its role and grain direction. Any increase beyond floating point tolerance calls for a fresh rectangle. A reduction alone allows trimming. Very small differences can round away on screen. The diagram compares shapes at a common scale within each view. It does not optimize placement on a roll or check selvage width. It assumes sufficient cloth and excludes closures, interfacing, print matching, shrinkage, piecing, cutting errors and construction tolerances.

The example replaces two 66.7 × 77 cm pieces and trims 2 × 10 cm from the band. That displaces 10,291.8 cm². At zero reuse, estimated disposal is 1.02918 m². Replacement panels need 10,395 cm². These quantities answer different questions and must never be added as waste. Reuse is a user assumption. Neither reading is verified. No savings, environmental effect or real world accuracy has been measured.

## Walkthrough credits

The clip uses the app’s own sample data, English captions, Google Gemini text to speech and original instrumental audio. Codex assisted with the script and production.
