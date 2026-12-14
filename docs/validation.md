# Validation and handoff

## Source checks

Run `npm test` with Node.js 18 or newer. The script checks JavaScript syntax, manifest structure, token counts and selected contrast pairs. This is not a Figma runtime test.

## Figma Desktop acceptance checklist

- [ ] Import the manifest and run once in a blank Design file.
- [ ] Confirm Tokens, Components and Documentation pages exist.
- [ ] Confirm 20 primitive colors, 27 semantic aliases and 13 dimension variables.
- [ ] Confirm eight text styles and two effect styles.
- [ ] Confirm five native component sets and 21 variants.
- [ ] Inspect label resizing, Auto Layout spacing and variable bindings.
- [ ] Change variant properties on instances and verify visual states.
- [ ] Check enabled text contrast at WCAG AA thresholds: 4.5:1 normal, 3:1 large.
- [ ] Review focus and error indicators; do not rely on color alone.
- [ ] Check for clipping, overlapping variants and inconsistent alignment.
- [ ] Enable view sharing and verify the Figma link in a private browser.

## Known limitations

The Figma connector quota prevented runtime execution in the original session. The generator requires local Figma Desktop execution. No completed Figma screenshot or automated accessibility certification is claimed. Prototype interactions, dark mode and production keyboard behavior are outside this milestone.

If the generator stops after creating some pages, use a fresh blank file rather than rerunning into a partial library.
