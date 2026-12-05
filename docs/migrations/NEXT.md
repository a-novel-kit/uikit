# Upgrading to NEXT

`@a-novel-kit/uikit-storybook` moves to Storybook 11, which builds Svelte CSF into its Svelte frameworks, so the preset
no longer registers `@storybook/addon-svelte-csf`.

## Do I need to act?

**Required if your app uses `@a-novel-kit/uikit-storybook`.** The preset now needs Storybook 11, and Storybook 11 fails
the build when `@storybook/addon-svelte-csf` is installed.

## Move to Storybook 11 and drop the CSF addon

Upgrade `storybook` and every `@storybook/*` package to 11, remove `@storybook/addon-svelte-csf` from your
dependencies, and import `defineMeta` from your framework package:

```diff
-import { defineMeta } from "@storybook/addon-svelte-csf";
+import { defineMeta } from "@storybook/svelte-vite";
```

In a SvelteKit app, import it from `@storybook/sveltekit` instead. The old import stops resolving once the addon is
removed, so rename it in every `*.stories.svelte` file. Run `storybook build` to confirm.
