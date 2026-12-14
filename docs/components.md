# Component specifications

## Button — 9 variants

Properties: Type = Primary / Secondary / Ghost; State = Default / Hover / Disabled.

Anatomy: container and editable label. Use one primary action per action group; secondary and ghost actions reduce emphasis. Use the disabled state only when the action is unavailable.

## Input field — 4 variants

State = Default / Focus / Error / Disabled.

Anatomy: persistent label, outlined field, helper or error message. Keep labels visible; error messages should explain how to correct the value. Focus uses a stronger outline.

## Dropdown — 3 variants

State = Closed / Open / Selected.

Anatomy: label, trigger, indicator and optional list. Use for short single-choice lists. Display the selected value and make options distinguishable.

## Modal — 2 variants

Actions = One / Two.

Anatomy: title, close affordance, explanatory body, action row. Reuses button instances. Use a specific confirmation label and provide dismissal. The sample uses a deletion confirmation; consuming applications should implement appropriate destructive-action behavior.

## Navbar — 3 variants

Active = Overview / Tasks / Notes.

Anatomy: brand, navigation links, search action, avatar. Keep links in a stable order and highlight the current section. The Focus link is present but has no dedicated active variant in this version.

## Foundations and reuse

- Use semantic variables instead of hardcoded colors.
- Use Inter text styles and the 4px spacing rhythm.
- Keep component instances linked to masters.
- Visual states are not automatically wired interactions.
- See the generated Documentation page for examples and usage notes.
