# Contributing to A-Novel UI

A-Novel UI is the design system of the A-Novel web applications. Its Svelte components start from
native HTML elements, style themselves with semantic design tokens, and take their content through
Svelte snippets. The foundations they render with ship as separate packages, which an application
imports once.

Product workflows and screen-specific components live in the applications that use them.

This guide covers what is specific to the design system. Set up the shared toolchain with the
[developer guide](https://a-novel-kit.github.io/stack/), and read the [README](./README.md) first for
the package map. [Libraries](https://a-novel-kit.github.io/stack/architecture/#libraries) holds what
is true of every library.

What a change should look like lives in the [Storybook](https://a-novel-kit.github.io/uikit/): the foundations hold
one row per role for every value, and the guidelines hold the visual direction, the forms, the copy and the
[design process](https://a-novel-kit.github.io/uikit/?path=/docs/guidelines-designing-a-change--documentation) a
material change follows. This guide covers how the code delivers it.

## What belongs here

A pattern belongs in uikit when an application can use it without product knowledge. Product
workflows, page shells, manuscript rendering, and screen composition stay in the application or
feature package that owns them. No token, component, prop, story or comment names a product concept. A piece that is
only partly shareable splits: the generic part comes here, and the rest stays with its application.

Each package owns one layer of the system:

- `packages/tokens` owns every design value. Components read semantic tokens, never primitive palette
  steps.
- `packages/fonts` owns the font files, their declarations, and their licenses.
- `packages/storybook-config` is the Storybook preset that the workbench and the applications share.
- `packages/storybook-workbench` is the private workbench that documents every component and foundation.

A runtime package never depends on Storybook. The workbench's helpers stay out of the component package, and an
application installs `@a-novel-kit/uikit-storybook` as development tooling of its own.

Components take their icons from `@lucide/svelte`, through its typed components. A custom SVG icon ships from an
asset package with its provenance, and no component loads an icon from a remote service or an icon font. The brand
images ship from [A-Novel UI assets](https://github.com/a-novel-kit/ui-assets), which releases apart from uikit, so
uikit's CI never downloads their Git LFS sources.

`pnpm lint` fails when a source file authors a color outside OKLCH, or when a component reads a
primitive palette token.

## Public API

`packages/uikit/src/lib/index.ts` is the component package boundary. Export each public component and
its types there. Internal renderers, context keys, and helpers stay unexported.

Token names, component APIs, behavior, accessibility and package exports are consumer contracts. A visual choice may
evolve, but renaming or removing a published token, prop or export breaks its consumers: the commit marks the break,
and the release's guide in [`docs/migrations`](./docs/migrations/README.md) tells consumers what to change.
Implementation selectors are never part of the API. A CSS custom property becomes public only when consumer theming is
an intended contract, and then it is documented.

Each published package declares an explicit `exports` map, a `files` allowlist, and CSS side effects
where applicable. `pnpm build:ci` builds every package, verifies the built export targets and the
uikit barrel, and dry-runs the publish.

## Token architecture

The tokens come in three tiers:

1. **Bases and named ratios** hold the scale mathematics. Each step multiplies its base by a plain number in `calc()`,
   as `--space-4: calc(var(--space-base) * 4)`. A multiplier is never a token.
2. **Primitive tokens** expose the generated palettes and metric scales to design-system authors.
3. **Semantic and component tokens** name an intent, which applications and components consume.

The [tokens README](./packages/tokens/README.md) describes the scale model, the palette generator and the token
contract check. These rules keep the tiers small and honest:

- Derive spacing, control heights, radii, borders, focus, motion and type from a few bases. Named density, emphasis
  and major ratios apply where they fit, never the golden ratio on every dimension.
- Name a semantic token by its role, such as `--color-surface-canvas` or `--color-text-muted`, never by its
  appearance.
- Give every step of a public scale one role, written beside its definition in `tokens.css` and in its row of the
  Storybook foundations. Remove a step nothing consumes: an unused step is a choice left open. One value takes one
  name: `--color-surface-overlay` doubled `--color-surface-island-strong` until uikit dropped it.
- Bind choices that travel together in one token. A text style (`--text-*`) is a `font` shorthand that sets weight,
  size, line height and family at once, so no element picks them apart.
- Keep the arithmetic in CSS. The palette is the one generated part, and it changes through the generator's bases.
- Derive every semantic alpha, overlay and state from the palette with `color-mix()`. A transparent variant mixes a
  semantic color with `transparent`, never an opaque duplicate with a hand-picked alpha.
- Make an overlay or interaction token relative to the backdrop it sits on. A hover stays distinct on the canvas, an
  island, glass, a popover and a dialog, so a backdrop and a control state never share one opaque token.
- Use `rem` for spacing and type, the line heights that come with each text style, named motion tokens and logical
  dimensions. Zero and intrinsic keywords take a token only when they are a public design choice.
- Keep dark the default theme. A theme changes semantic aliases, never component selectors.

Color holds five contracts, each testable on its own: hue topology, tone and chroma scaling, output gamut and
fallback, semantic foreground and background pairs, and graphic effects.

- Work in an Oklab-derived model such as OKLCH. Choose absolute or gamut-relative chroma deliberately, inspect every
  hue after mapping, and record each rare optical correction. Equal parameters do not give equal appearance.
- Map out-of-gamut colors with a maintained constant-hue perceptual algorithm. Clamping converted RGB channels shifts
  hue and flattens one family more than another.
- Emit each palette step as an `oklch()` color, which the browser maps to the display's gamut at paint time. Runtime
  packages carry no build-time converter, and sRGB and Display P3 renderings keep the same meaning.
- Shape dark neutral ramps with a low-chroma field and a non-linear tone curve, so early surfaces stay dark while upper
  text steps separate clearly. Shape accent ramps with perceptual, gamut-aware curves that keep the upper steps vivid
  without turning every step pastel.
- Darken a color along its ramp. Lowering lightness at the same chroma leaves the gamut and clips to another hue, as
  the genre magenta once turned plain red.
- Set a chroma budget per region: one accent dominates, a second marks only a stable distinction, and most of the
  area stays neutral.
- Never dull a hue to level it with another. Each family's chroma rises to its own gamut's edge, and its tint and its
  ink carry its strength. One chroma cap for every hue once washed the whole palette out.
- Interpolate gradients in OKLCH or Oklab, named in the gradient. Where distant endpoints give a muddy midpoint, add a
  transition stop.
- Effect tokens, the gradients today, derive from the same palette and scales. They carry no meaning and play no part
  in text contrast, stay static by default, and hold under reduced motion and forced colors.

These sources inform the model: [CSS Color 4](https://www.w3.org/TR/css-color-4/) for syntax, interpolation and gamut
mapping, the [Design Tokens format](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) for
token vocabulary, and [Color.js](https://colorjs.io/docs/gamut-mapping.html) for the build-time conversion.

## Component contracts

Components are small composition primitives:

- Start from the native element that owns the behavior before adding custom keyboard or focus logic.
  A custom select, combobox, menu or dialog exists only where the native contract cannot meet the need, and follows
  its [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) keyboard and focus model.
- Expose content and subregions as Svelte snippets rather than configuration objects.
- Keep optional presentation around the essential semantic element.
- Forward the native attributes a consumer needs, and preserve the links, values, and event handlers
  the application owns. Keep defaults safe, such as a button's `type="button"`, and refuse invalid combinations.
- Reuse the shared public types for sizes, feedback tones, layout gaps, and selectable options.
- Keep rendered state in a [controller](https://a-novel-kit.github.io/stack/practices/frontend#components-and-controllers). A stateful component takes
  one `controller` prop, and `controllers.svelte.ts` exports a default factory for it.
- Style with semantic CSS tokens only.

The [Composition](https://a-novel-kit.github.io/uikit/?path=/docs/guidelines-composition--documentation) guideline
holds the rules for props, snippets and controllers. A component defines each state that applies to it: hover,
active, focus-visible, disabled, loading, invalid, selected and high contrast. Persistent states (selected, checked,
expanded, invalid, loading, disabled) outrank the transient hover and press, which never erase them. A component that
resets a native control's appearance restores focus-visible, disabled, invalid, autofill, forced-colors and platform
input behavior itself.

A boundary takes the lightest form that holds: composition and gap first, then a surface or opacity shift, then
elevation, then a border where interaction, structure or forced colors need one. Layout primitives stay generic
geometry. Landmarks, navigation models, routes, product labels, workflow steps and final shells belong to the
application.

Every exported component, type, and component-specific prop has concise JSDoc, and every public
component opens with an `@component` comment. `pnpm lint` fails when one is missing. Document what the
contract accepts or returns and how a consumer uses it. Rationale that spans packages belongs in this
guide, and source comments explain the constraints a reader cannot see in the code.

## Generated files

The color tokens and vendored fonts are generated from sources in their package. Change the source,
never the generated values, and regenerate as the [tokens](./packages/tokens/README.md#color) and
[fonts](./packages/fonts/README.md#reproducing-the-vendored-fonts) READMEs show. `pnpm lint` fails
when a generated color file drifts from its source. Review both bytes and licensing whenever
the font source list changes.

## Working on a component

Run Storybook while working on UI, and add or update stories for every public state, variant, and
composition pattern. It serves on port 6006 without opening a browser.

```bash
pnpm storybook
```

A change moves in this order:

1. Define or amend the smallest foundation contract it needs.
2. Build the component from native behavior and semantic tokens.
3. Add behavior tests and the complete matrix of story states.
4. Update the component or foundation page.
5. Run every gate below.
6. Inspect the rendered change in Storybook at narrow and wide widths, with the keyboard alone, under reduced motion,
   and in the contrast settings that apply.

Inspect combined and transient states in the canvas, never from selectors or isolated snapshots: selected and
hovered, focused, open, loading, invalid, disabled, a long label and a narrow container. A visual contract is
approved from the render, never from source.

Before handing off, format the repository and run every gate CI runs:

```bash
pnpm format
pnpm lint
pnpm test:ci
pnpm build:ci
```

`pnpm test:ci` runs the unit, browser, and Storybook suites in turn. The browser and Storybook suites
need Chromium. `pnpm exec playwright install chromium` downloads it, and CI runs them in the Playwright
container image.

Storybook accessibility violations fail `pnpm test:storybook`. Fix the violation, and suppress a rule
only for a documented component constraint.

## Writing stories and docs

Every story follows the shared [stories](https://a-novel-kit.github.io/stack/practices/frontend-tests#stories) rules. The
[workbench README](./packages/storybook-workbench/README.md#authoring-conventions) sets where stories and pages
live. The design system adds these:

- Pin a review story's scenario with a fixed-state controller from `@a-novel-kit/uikit-storybook`.
- Write a component page as a short, stable reference: a one-line purpose, rendered examples, usage, variants,
  composition, states, accessibility and API, as they apply. It says what exists and how to use it, and leaves out
  decision history, rejected alternatives and rollout notes.
- Render a foundation with the real tokens, each token name beside its rendered value. A new or removed token changes
  its foundations table and the comment beside its definition in the same change.
- Prefer Storybook's official blocks and addons. A local block exists only where they cannot express the contract,
  and a decorative docs widget never adds a dependency.
- Keep the manager, docs and canvas on the A-Novel dark theme, with a contrasting background option for checking a
  component. The theme aligns Storybook's type and color roles with A-Novel and keeps its default spacing and widget
  geometry.

## Contrast

Check contrast as the shared [stories](https://a-novel-kit.github.io/stack/practices/frontend-tests#stories) rules say: in the real browser, with a margin
above the threshold, fixed in the owning token. Gate the semantic pairs a reader sees, in every theme and on every
backdrop that holds them, never adjacent palette steps.

- axe reports contrast as incomplete over a background image, a gradient or an overlapping layer. Measure the
  brightest point of every lit surface by hand, and record the ratio beside its token.
- Keep grain and patterns off surfaces that carry text.

## Visual changes

CI compares every story's viewport with the reference screenshots of `master`, kept in a private
Google Drive. A pull request that changes how a story looks fails the `visual-comparison` check, which
links an **Old / New / Diff** page. A maintainer reviews that page, then adds the
`allow-screenshot-change` label. A push removes the label. New stories need no approval, and approval
never waives a failing play function or accessibility check.

A play function asserts behavior, never a style, as [screenshot comparisons](https://a-novel-kit.github.io/stack/practices/frontend-tests#screenshot-comparisons)
explains: Motion stories that pinned their shadow geometry once failed on a token tweak the label could not waive.

## Refining a component

A refinement pass keeps the [visual direction](https://a-novel-kit.github.io/uikit/?path=/docs/guidelines-visual-direction--documentation),
compact metadata and vivid semantic accents. Tune the semantic role that owns a look, and compare renders before and
after across every consumer of that role.

- Judge a color with its area and its backdrop. A large status box takes a quieter tint with a clear icon and accent.
  Vividness comes from chroma and foreground contrast before any added white or opacity.
- Keep a control variant in its color family through hover and selection.
- Tell outer margins from inner padding. A narrow screen takes small outer gutters while panels, dialogs and buttons
  keep their room inside. Compact labels never shrink a touch target.
- Share anatomy where the responsibility matches: a heading with trailing controls, supporting text, content and
  actions. An omitted region leaves no spacing behind, and ordinary body content needs no wrapper unless the wrapper
  holds a real layout rule.

Finish by removing compensating overrides and duplicated machinery. A coherent pass may leave most components
unchanged.

## Publishing

- Each package's `files` allowlist ships its README, license, declarations, the CSS and assets it needs, and
  third-party licenses and provenance. Tests, stories, fixtures, Storybook and private source stay out.
- Keep runtime dependencies minimal, and weigh a new one as the
  [dependency guide](https://a-novel-kit.github.io/stack/practices/choosing-dependencies) describes.
- Test imports through the package root and its documented subpaths. A deep source import is not a contract.
- Reproduce a consumer regression against the released version, then verify the fix through the packed archive or a
  released patch in a representative consumer. A workspace link hides export, dependency, CSS order and composition
  defects that only show at the package boundary.

The `storybook` workflow publishes the static Storybook to GitHub Pages from `master`. Its build holds no secret and
no private environment data.

## Review checklist

- Component CSS holds no raw color, space, radius, border, type or motion value, and the token contract check passes
  with every `off-scale:` exception justified.
- Text takes a `--text-*` style with its role's color, and each space, size, radius, shadow and duration is the one its
  foundations row gives.
- A new or removed token changes its foundations row and its comment in `tokens.css`.
- Every line is the divider or the outline token, and a surface that holds controls carries `data-island`. A section's
  title comes from `Section`, outside its cards.
- Nothing glows, and gradients avoid muddy midpoints.
- Semantic names survive a palette or density change, and translucent interaction layers stay distinct on every
  surface without a second hard-coded color system.
- Public components stay small semantic bricks, and optional presentation composes without boolean or position props.
- Every interaction state works from the keyboard, shows its focus, and has a story and a test. Persistent states keep
  their hierarchy under hover and press.
- Wide-gamut and sRGB renderings keep role, contrast and hierarchy, and decorative effects carry no meaning and do not
  move by default.
- Shared layout exports stay generic geometry, never application shells or workflow recipes.
- Foundation and component pages render the actual package code.
- Package archives hold only supported consumer files and the right licenses.

## Implementation patterns

These patterns solve problems a reader cannot see in the code at a glance. Each one exists because the obvious
version broke.

### Browser baseline

uikit follows the shared [browser baseline](https://a-novel-kit.github.io/stack/practices/frontend#browser-baseline): every supported browser renders a
backdrop blur, for one, with no fallback. Anchor positioning, newer, stays behind `@supports`. A prefixed property stays until its standard form is widely
available: `-webkit-backdrop-filter` stays beside `backdrop-filter`, for Safari before 18, until March 2027.

### What holds a control

`tokens.css` owns the canvas and island context in one rule, `[data-island] > *`, which resets
`--color-field-border`, `--border-width-outline` and `--color-action-disabled-surface`. Every uikit island carries
`data-island`. A new context-dependent look adds one declaration to that rule, never a selector per component.

### Hover and borders

- Every `:hover` treatment sits inside `@media (hover: hover)`. `:active` keeps the pressed look on touch.
- Remove a border with `border-width: 0` where its color transitions. The `border: 0` shorthand resets the color to
  the text color, and the next state fades from it as a light outline: the shells' rail buttons flashed one each time
  the rail collapsed.

### Lines over fills

A shape's line sits above what the shape holds. A fill or a clipped layer painted over a line's edge eats its inner
antialiasing: straight edges keep their weight while every corner thins, most on a bright line over a dark field at
one pixel per point.

- A line and the fill it frames share one element, as a field's border does over its background.
- Where a layer of its own fills the shape, such as a card's backdrop blur, the line is an `outline`, which paints
  above the content. An open list draws its outline over its frost with `outline-offset` at minus its width, over a
  transparent border that holds its room.
- A spread `box-shadow` ring sits under the fill, and a child clipped by `overflow` never meets its parent's border:
  `Table` carries its fill on the bordered scroller for that reason.
- Judge a corner at one pixel per point, magnified. A high-density render hides the loss.

### Frost that something crosses

A backdrop blur reads only what lies under its own box, so whatever crosses a frosted edge stays sharp there. Where
something can cross it, as a button under an open list does, paint the frost on a layer that reaches past the box by
twice the blur radius. Clip it back with a layer of the box's own size (`overflow: clip`) under the box's outline, and
scroll the content inside, so the frost stays in place. The internal `Listbox`, behind `Select` and `Combobox`, shows
the pattern.

### Blur behind a modal dialog

A backdrop blur is recomputed over its whole box for every frame drawn above it, whatever changed, and costs by area,
not radius. A modal `Dialog` that blurred through its backdrop, whose box is the viewport, blurred the whole screen
again on every hover or keystroke inside it: 37 ms a frame at 1080p without a GPU.

The page takes the blur instead, through `filter` on the root (`:root:has(dialog.dialog:modal[open])`), and the
backdrop only dims. A filtered page is blurred once and then only composited, so the same dialog holds 60 frames a
second, through its fades too. The top layer, where a dialog lives, lies outside the root's filter. The root is the one
element whose filter leaves fixed descendants in place. Three rules keep it cheap:

- The page's own frosted surfaces (cards, sticky bars, the consent banner, toasts) carry `data-frost`, and drop their
  blur under a modal dialog once the backdrop has faded in. A zero-length `backdrop-filter` transition delayed by
  `--duration-normal` does it, so none shows unfrosted. With them blurring, the root drew 54 frames a second against
  60 on Account.
- What animates on the page pauses (`animation-play-state`), since each of its frames would blur the page again.
- A fullscreen dialog covers the page, so it blurs nothing.

Blurring only strips around the panel fixed the dialog at rest but not its fades. Measure such a change in a real
browser window without GPU compositing (`--disable-gpu`): a harness that redraws every frame in full hides every gain.

### Requests above a modal dialog

A modal dialog makes every node outside it inert, the top layer included, so a popover cannot float a request above
it. A request the reader must stay able to answer, such as the consent banner, also renders inside the topmost modal
`Dialog`, through the internal `overModal` list. The page's own copy stays, inert under the backdrop, and the copy
inside crossfades over it with the dialog. While a request waits, a dialog fades without rising, since a transform
would carry the fixed copy along.

### Floating surfaces

A floating surface leaves its inset to its owner, since the inset sets its distance from its source. The internal
`FloatingSurface` once reset it on anchored surfaces, which pressed every list, menu and tooltip against its source.
Where the browser leaves a surface away from its source, as one without anchor positioning does or Safari on iOS 26
with its floating toolbars, a script places it under its source at the owner's gap and follows the page as it
scrolls.

### Fields

- A compound control draws through its well, the internal `Well`. The well lights while its marked native control
  (`data-well-control`) shows focus, so a button inside the field never lights it.
- A button inside a field is built from the internal `FieldButton`, as the `PasswordInput` toggle and the `Combobox`
  trigger are, and sits in the well's end group (`data-well-end`).
- An open list keeps a configurable maximum block size and scrolls past it. Listbox, menu and popover families share
  surface, option-row, spacing, radius and elevation tokens, and keep their own selection and keyboard models.

### Alignment

Center a consumer's rendered option in its row as a box: the span that holds it is a flex container that centers its
items. An inline-flex box that starts with an icon or a flag takes the icon's bottom edge as its baseline, so on a
text line it rides above the row's middle, as Account's language select did by 2px. Align asymmetric icons and marks
optically, inside their real control, and never expose an offset as a prop.

### The page canvas

`canvas.css` hangs the lamp on a `body::before` layer fixed behind the page, since iOS ignores a fixed background.
The layer sets `will-change: transform`: iOS drops a fixed layer without a compositing layer of its own once the page
scrolls far. Chrome on iOS still moves fixed layers as its toolbar collapses
([WebKit bug 297779](https://bugs.webkit.org/show_bug.cgi?id=297779)) and can lose the lamp, which Safari keeps, and
no CSS works around it. The stylesheet also styles the links iOS makes of an email address or a date
(`a[x-apple-data-detectors]`) as plain text.

## Questions?

[Open an issue](https://github.com/a-novel-kit/uikit/issues) with the component or package involved,
the expected contract, and a minimal reproduction.
