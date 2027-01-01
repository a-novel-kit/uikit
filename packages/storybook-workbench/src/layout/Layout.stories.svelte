<script module lang="ts">
  import {
    Badge,
    Button,
    Card,
    Container,
    Grid,
    Inline,
    Input,
    PageHeader,
    Section,
    Select,
    Separator,
    SplitPane,
    Stack,
    StickyBar,
    Switch,
  } from "@a-novel-kit/uikit";
  import { fixedChecked, fixedSelect } from "@a-novel-kit/uikit-storybook";

  import { LibraryBig, Search as SearchIcon } from "@lucide/svelte";
  import { defineMeta } from "@storybook/svelte-vite";
  import { expect, within } from "storybook/test";

  const sortController = fixedSelect<string>("edited");
  const sectionSwitchController = fixedChecked(true);

  const ghostItems = [
    { title: "The harbor lights", text: "A short one." },
    {
      title: "The cartographer",
      text: "A mapmaker who only draws places that no longer exist is hired to chart a town that has not been built yet.",
    },
    { title: "Salt and ash", text: "Two sisters, one inn, and the winter that closes the pass." },
    { title: "Notebooks", text: "A building, six floors, a single night without power." },
    {
      title: "The long table",
      text: "A family gathers every summer at the same house, and every summer someone leaves a letter under a plate. This year, the letter is addressed to the house.",
    },
    { title: "Lantern", text: "A play in three acts." },
  ];

  // Focuses the first card's link as the keyboard would, so the screenshot and the accessibility check see a card lit,
  // even after an earlier click in the same page.
  async function lightFirstCard({ canvasElement }: { canvasElement: HTMLElement }) {
    const [link] = within(canvasElement).getAllByRole("link");
    link.focus({ focusVisible: true });
    await expect(link.matches(":focus-visible")).toBe(true);
  }

  const { Story } = defineMeta({
    title: "Layout/Primitives",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component: "Layout primitives arrange and constrain content with the shared spacing scale.",
        },
      },
    },
  });
</script>

<Story name="Stack and inline" asChild>
  <Container size="md">
    <Stack gap="6">
      <PageHeader
        as="div"
        headingLevel={2}
        eyebrow="Layout primitive"
        title="Structure before decoration"
        description="Stack controls vertical rhythm; Inline aligns related controls and wraps when space runs out."
      >
        {#snippet actions()}
          <Button variant="text" tone="neutral">Cancel</Button>
          <Button>Save layout</Button>
        {/snippet}
      </PageHeader>
      <Inline gap="3" wrap>
        <Button size="sm">Primary</Button>
        <Button size="sm" variant="outline">Secondary</Button>
        <Button size="sm" variant="ghost" tone="neutral">Quiet action</Button>
      </Inline>
    </Stack>
  </Container>
</Story>

<Story
  name="Header with a search"
  parameters={{
    docs: {
      description: {
        story:
          "Search fills the space before sort and creation. The footer keeps the total and matches in view as the list scrolls.",
      },
    },
  }}
  asChild
>
  <Container size="md">
    <Stack gap="4">
      <div class="collection-header">
        <PageHeader title="Projects" />
        <Input type="search" aria-label="Search projects" placeholder="Search projects" value="harbor">
          {#snippet startAdornment()}<SearchIcon size="var(--icon-size-sm)" aria-hidden="true" />{/snippet}
        </Input>
        <Select
          aria-label="Sort by"
          controller={sortController}
          options={[
            { value: "edited", label: "Recently edited" },
            { value: "title", label: "Title A to Z" },
          ]}
        />
        <Button>Create a project</Button>
      </div>
      <Card><strong>The harbor lights</strong></Card>
      <StickyBar edge="end">
        <div class="counts" role="status">
          <LibraryBig size="var(--icon-size-sm)" aria-hidden="true" />
          100 projects
          <span aria-hidden="true">·</span>
          <span class="matches">1 result</span>
        </div>
      </StickyBar>
    </Stack>
  </Container>
</Story>

<Story name="Intrinsic grid" asChild>
  <Container size="lg">
    <Grid minItemWidth="sm" gap="4">
      {#each ["Canvas", "Raised", "Overlay"] as surface, index (surface)}
        <Card surface={index === 0 ? "subtle" : index === 1 ? "raised" : "overlay"}>
          <Stack gap="2">
            <strong>{surface}</strong>
            <span class="muted">Cards wrap when the available width changes.</span>
          </Stack>
        </Card>
      {/each}
    </Grid>
  </Container>
</Story>

<Story
  name="Titled sections"
  parameters={{
    docs: {
      description: {
        story:
          "A section's title, explanation and controls sit on the surface that holds it, above its cards. A card names itself only as an item, with a section inside it, and its rows part with a separator.",
      },
    },
  }}
  asChild
>
  <Container size="sm">
    <Stack gap="8">
      <Section title="Devices" description="The devices signed in to your account.">
        {#snippet actions()}
          <Button variant="outline" tone="neutral" size="sm">Sign out everywhere</Button>
        {/snippet}
        <Card>
          <Stack gap="3">
            <Inline gap="2">
              <span>Firefox on Linux</span>
              <Badge tone="brand">This device</Badge>
            </Inline>
            <Separator />
            <span>Safari on iOS</span>
          </Stack>
        </Card>
      </Section>
      <Section title="Privacy">
        <Card>
          <Switch
            controller={sectionSwitchController}
            label="Record where my devices sign in from"
            description="Shows the approximate location of each device on your account page."
          />
        </Card>
      </Section>
      <Section title="Credentials" description="What you sign in with.">
        <Card>
          <Section title="Email and password">
            <span class="muted">maya.chen@example.test</span>
          </Section>
        </Card>
        <Card>
          <Section title="Passkey">
            <Inline gap="2">
              <Button disabled>Add a passkey</Button>
              <Button variant="outline" tone="neutral" disabled>Learn more</Button>
            </Inline>
          </Section>
        </Card>
      </Section>
    </Stack>
  </Container>
</Story>

<Story
  name="Nested cards"
  parameters={{
    docs: {
      description: {
        story:
          "A raised card is frosted glass the app's lamp shines through. A raised card inside it keeps the parent's glass and stands out by its shadow alone, so one group holds a card per option.",
      },
    },
  }}
  asChild
>
  <Container size="sm">
    <Card>
      <Stack gap="4">
        <strong>Credentials</strong>
        {#each ["Email and password", "Another sign-in"] as option (option)}
          <Card>
            <Stack gap="2">
              <strong>{option}</strong>
              <span class="muted">Each way to sign in sits on a card of its own.</span>
            </Stack>
          </Card>
        {/each}
      </Stack>
    </Card>
  </Container>
</Story>

<Story
  name="Ghost cards"
  play={lightFirstCard}
  parameters={{
    docs: {
      description: {
        story:
          "A ghost card groups an item with its link: the canvas's own color under a raised card's veil and blur, ringed in the veil that fills it once lit, double weight on the canvas. It lights as a raised card under the pointer, or once something in it takes the keyboard's focus. The list keeps its reading order at every width.",
      },
    },
  }}
  asChild
>
  <Container size="md">
    <ul class="collection">
      {#each ghostItems as item (item.title)}
        <li>
          <Card surface="ghost">
            <Stack gap="2">
              <a href="#{item.title}">{item.title}</a>
              <span class="muted">{item.text}</span>
            </Stack>
          </Card>
        </li>
      {/each}
    </ul>
  </Container>
</Story>

<Story
  name="Ghost cards in a card"
  play={lightFirstCard}
  parameters={{
    docs: {
      description: {
        story:
          "A ghost card inside a raised card drops its own blur, and lit, it takes its parent's glass, as a nested raised card does, so its text keeps its contrast.",
      },
    },
  }}
  asChild
>
  <Container size="sm">
    <Card>
      <Stack gap="4">
        <strong>Recent projects</strong>
        {#each ghostItems.slice(0, 3) as item (item.title)}
          <Card surface="ghost">
            <Stack gap="2">
              <a class="item-link" href="#{item.title}">{item.title}</a>
              <span class="muted">{item.text}</span>
            </Stack>
          </Card>
        {/each}
      </Stack>
    </Card>
  </Container>
</Story>

<Story name="Split pane" asChild>
  <Container size="lg">
    <SplitPane>
      {#snippet secondary()}
        <Card surface="subtle">
          <Stack gap="3">
            <strong>Supporting details</strong>
            <span class="muted">The secondary pane wraps below the primary pane when space runs out.</span>
          </Stack>
        </Card>
      {/snippet}
      <Stack gap="3">
        <strong>Primary content</strong>
        <p class="muted">SplitPane arranges regions without assigning landmarks or surface styling.</p>
      </Stack>
    </SplitPane>
  </Container>
</Story>

<style>
  .collection {
    display: grid;
    gap: var(--space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .collection a,
  .item-link {
    color: var(--color-text-primary);
    font-weight: var(--font-weight-bold);
  }
  .collection-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: var(--space-3);
  }
  .counts {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    border-block-start: var(--border-width-thin) solid var(--color-border-divider);
    padding-block: var(--space-2);
    color: var(--color-text-muted);
    font: var(--text-meta);
    font-variant-numeric: tabular-nums;
  }
  .matches {
    color: var(--color-text-accent);
  }
  @media (min-width: 48rem) {
    .collection-header {
      grid-template-columns: auto minmax(0, 1fr) calc(var(--layout-sidebar-min) * var(--ratio-density)) auto;
    }
  }
  strong {
    color: var(--color-text-primary);
  }
  .muted {
    margin: 0;
    color: var(--color-text-muted);
    font: var(--text-body);
  }
</style>
