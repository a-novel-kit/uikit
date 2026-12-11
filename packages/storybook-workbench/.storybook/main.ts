import { fileURLToPath } from "node:url";

import { mergeConfig } from "vite";

import type { StorybookConfig } from "@storybook/svelte-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.{js,ts,svelte}"],
  addons: ["@a-novel-kit/uikit-storybook"],
  framework: "@storybook/svelte-vite",
  storySorts: [
    {
      order: [
        "Overview",
        "Foundations",
        ["Color system", "Layout & shape", "Typography", "Brand images", "Motion & depth"],
        "Components",
        ["Catalog", "Button", "Action controls"],
        "Layout",
        "Forms",
        "Navigation",
        "Data display",
        "Feedback",
        "Overlays",
        "Icons",
        "Guidelines",
        ["Designing a change", "Visual direction", "Composition", "Forms", "Accessibility", "Content & layout"],
      ],
    },
  ],
  // Stories import the UI packages as an application does. These aliases resolve them to workspace
  // source for Storybook and its Vitest project alike.
  viteFinal: async (config) =>
    mergeConfig(config, {
      resolve: {
        alias: [
          {
            find: /^@a-novel-kit\/uikit\/authorization$/,
            replacement: fileURLToPath(new URL("../../uikit/src/lib/authorization.ts", import.meta.url)),
          },
          {
            find: /^@a-novel-kit\/uikit$/,
            replacement: fileURLToPath(new URL("../../uikit/src/lib/index.ts", import.meta.url)),
          },
        ],
      },
    }),
};

export default config;
