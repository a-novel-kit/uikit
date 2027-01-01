<script module lang="ts">
  import {
    Button,
    Card,
    Checkbox,
    ChipGroup,
    Combobox,
    Dialog,
    ErrorSummary,
    Field,
    Fieldset,
    FileInput,
    FormActions,
    Grid,
    IconButton,
    Input,
    PasswordInput,
    RadioGroup,
    Select,
    Slider,
    Stack,
    StickyBar,
    Switch,
    TagInput,
    Textarea,
  } from "@a-novel-kit/uikit";
  import { reviewStoryGlobals } from "@a-novel-kit/uikit-storybook";

  import { ListFilter, Lock as LockIcon, Search as SearchIcon, Users as UsersIcon } from "@lucide/svelte";
  import { defineMeta } from "@storybook/svelte-vite";

  const visibilityOptions = [
    { value: "private", label: "Private" },
    { value: "organization", label: "Organization" },
    { value: "public", label: "Public", disabled: true },
  ] as const;

  const languageOptions = [
    { value: "en", label: "English" },
    { value: "fr", label: "French" },
    { value: "de", label: "German", disabled: true },
    { value: "es", label: "Spanish" },
    { value: "ja", label: "Japanese" },
    { value: "ar", label: "Arabic" },
    { value: "bn", label: "Bengali" },
    { value: "zh", label: "Chinese" },
    { value: "nl", label: "Dutch" },
    { value: "hi", label: "Hindi" },
    { value: "it", label: "Italian" },
    { value: "ko", label: "Korean" },
    { value: "pl", label: "Polish" },
    { value: "pt", label: "Portuguese" },
    { value: "ru", label: "Russian" },
    { value: "sv", label: "Swedish" },
    { value: "tr", label: "Turkish" },
    { value: "uk", label: "Ukrainian" },
    { value: "vi", label: "Vietnamese" },
  ] as const;

  const longGenreOptions = [
    { value: "speculative", label: "Speculative-historical-alternate-timeline" },
    { value: "noir", label: "Noir" },
  ];

  const genreOptions = [
    { value: "fantasy", label: "Fantasy" },
    { value: "mystery", label: "Mystery" },
    { value: "romance", label: "Romance" },
    { value: "scienceFiction", label: "Science fiction" },
    { value: "thriller", label: "Thriller" },
    { value: "western", label: "Western", disabled: true },
  ];

  const sectionedGenreOptions = [
    { value: "cyberpunk", label: "Cyberpunk", section: "Science fiction" },
    { value: "spaceOpera", label: "Space opera", section: "Science fiction" },
    { value: "fantasy", label: "Fantasy", section: "Fantasy" },
    { value: "urbanFantasy", label: "Urban fantasy", section: "Fantasy" },
    { value: "farce", label: "Farce", section: "Comedy" },
    { value: "satire", label: "Satire", section: "Comedy" },
  ];

  const { Story } = defineMeta({
    title: "Forms/Controls",
    tags: ["autodocs"],
    parameters: {
      docs: {
        description: {
          component:
            "Compose standalone controls with Field for labels, hints, errors, and required state. Optional content accepts text or snippets.",
        },
      },
    },
  });
</script>

<script lang="ts">
  import {
    fixedChecked,
    fixedChips,
    fixedCombobox,
    fixedOpen,
    fixedPressed,
    fixedSelect,
    fixedTags,
    fixedValue,
  } from "@a-novel-kit/uikit-storybook";

  type Visibility = (typeof visibilityOptions)[number]["value"];
  type Language = (typeof languageOptions)[number]["value"];

  const visibilityController = fixedSelect<Visibility>();
  const openVisibilityController = fixedSelect<Visibility>("private", true);
  const openUnsetVisibilityController = fixedSelect<Visibility>(undefined, true);
  const overContentBarController = fixedSelect<Visibility>("private", true);
  const invalidVisibilityController = fixedSelect<Visibility>();
  const composedVisibilityController = fixedSelect<Visibility>("private");
  const productUpdatesController = fixedChecked(true);
  const desktopAlertsController = fixedChecked(true);
  const densityController = fixedValue<string | undefined>("comfortable");
  const scaleController = fixedValue(72);
  const languageController = fixedCombobox<Language>("en", true);
  const disabledVisibilityController = fixedSelect<Visibility>("private");
  const disabledLanguageController = fixedCombobox<Language>("fr");
  const compactNavigationController = fixedChecked();
  const hiddenPasswordController = fixedPressed();
  const shownPasswordController = fixedPressed(true);
  const oneFileController = fixedValue<readonly string[]>(["chapter-one.pdf"]);
  const severalFilesController = fixedValue<readonly string[]>(["chapter-one.pdf", "chapter-two.pdf", "notes.txt"]);
  const tagsController = fixedTags(["slow-burn", "années-50", "maps"]);
  const longTagController = fixedTags(["a-tag-that-runs-far-longer-than-its-field-holds-on-one-line", "maps"]);
  const chosenGenresController = fixedChips(["fantasy", "mystery", "western"]);
  // Leaves the disabled Western unchosen, so the enabled group shows a disabled option as well.
  const someGenresController = fixedChips(["fantasy", "mystery"]);
  const searchedGenresController = fixedChips(["fantasy", "scienceFiction"], "fic");
  const missedGenresController = fixedChips(["fantasy"], "cyberpunk");
  const sectionedGenresController = fixedChips(["fantasy", "farce"]);
  const noGenresController = fixedChips([]);
  const openGenresController = fixedChips(["fantasy", "farce"], "", true);
  const coverController = fixedValue<readonly string[]>(["cover.png"]);
  const surfaceDialogController = fixedOpen(true);
  const longFileController = fixedValue<readonly string[]>([
    "the-complete-annotated-manuscript-with-every-revision-and-editor-comment-final-v12.pdf",
  ]);
</script>

<Story name="Text fields" asChild>
  <form class="form" onsubmit={(event) => event.preventDefault()}>
    <Grid minItemWidth="lg" gap="4">
      <Field label="Display name" hint="Use a short name people can scan." required>
        {#snippet children(control)}
          <Input {...control} placeholder="Untitled" />
        {/snippet}
      </Field>
      <Field label="Visibility">
        {#snippet children(control)}
          <Select {...control} controller={visibilityController} options={visibilityOptions} allowDeselect />
        {/snippet}
      </Field>
    </Grid>
    <Field label="Description" hint="Add context for other people.">
      {#snippet children(control)}
        <Textarea {...control} rows={4} autoSize placeholder="What should people know?" />
      {/snippet}
    </Field>
    <Field label="Identifier" error="This identifier is already in use.">
      {#snippet children(control)}
        <Input {...control} value="example" invalid />
      {/snippet}
    </Field>
    <FormActions><Button type="submit">Save changes</Button></FormActions>
  </form>
</Story>

<Story name="File upload" asChild>
  <div class="narrow">
    <Field label="Reference files" hint="Choose one or more PDF, EPUB, or text files.">
      {#snippet children(control)}
        <FileInput {...control} name="references" accept=".pdf,.epub,.txt" multiple />
      {/snippet}
    </Field>
  </div>
</Story>

<Story name="File upload states" asChild>
  <div class="form">
    <Field label="Chosen, with its cross">
      {#snippet children(control)}
        <FileInput {...control} controller={coverController} onClear={() => {}} />
      {/snippet}
    </Field>
    <Field label="Chosen, invalid" error="Choose an image under 256 KiB.">
      {#snippet children(control)}
        <FileInput {...control} controller={coverController} onClear={() => {}} />
      {/snippet}
    </Field>
    <Field label="Chosen, disabled">
      {#snippet children(control)}
        <FileInput {...control} controller={coverController} onClear={() => {}} disabled />
      {/snippet}
    </Field>
    <Field label="Chosen, small">
      {#snippet children(control)}
        <FileInput {...control} controller={coverController} onClear={() => {}} controlSize="sm" />
      {/snippet}
    </Field>
    <Field label="Chosen, large">
      {#snippet children(control)}
        <FileInput {...control} controller={coverController} onClear={() => {}} controlSize="lg" />
      {/snippet}
    </Field>
    <Field label="One file">
      {#snippet children(control)}
        <FileInput {...control} controller={oneFileController} />
      {/snippet}
    </Field>
    <Field label="Several files">
      {#snippet children(control)}
        <FileInput {...control} controller={severalFilesController} multiple />
      {/snippet}
    </Field>
    <Field label="Long file name">
      {#snippet children(control)}
        <FileInput {...control} controller={longFileController} />
      {/snippet}
    </Field>
    <Field label="Invalid" error="Choose a PDF file.">
      {#snippet children(control)}
        <FileInput {...control} invalid />
      {/snippet}
    </Field>
    <Field label="Disabled">
      {#snippet children(control)}
        <FileInput {...control} disabled />
      {/snippet}
    </Field>
    <Field label="Small">
      {#snippet children(control)}
        <FileInput {...control} controlSize="sm" />
      {/snippet}
    </Field>
    <Field label="Large">
      {#snippet children(control)}
        <FileInput {...control} controlSize="lg" />
      {/snippet}
    </Field>
  </div>
</Story>

<Story name="File upload with a preview" asChild>
  <div class="narrow">
    <Field label="Logo" hint="Shown in place of the title.">
      {#snippet children(control)}
        <div class="previewed">
          <span class="preview" aria-hidden="true"></span>
          <FileInput {...control} controller={coverController} accept="image/*" onClear={() => {}} />
        </div>
      {/snippet}
    </Field>
  </div>
</Story>

<Story
  name="Tags"
  parameters={{
    docs: {
      description: {
        story:
          "A space, a comma (Arabic, ideographic and full-width ones included) or Enter ends a tag; Backspace in the empty field takes the last tag back as text, and each tag's cross removes it. Text an input method is still composing stays as typed. The controller writes tags in lower-kebab-case through `kebabTag` and owns limits: its `add` reports whether it took the text, so a tag it refuses stays typed. The form receives each tag under `name`.",
      },
    },
  }}
  asChild
>
  <div class="form">
    <Field label="Tags" hint="A space ends a tag.">
      {#snippet children(control)}
        <TagInput {...control} name="tags" controller={tagsController} />
      {/snippet}
    </Field>
    <Field label="Empty" hint="A space ends a tag.">
      {#snippet children(control)}
        <TagInput {...control} name="empty" placeholder="slow-burn" />
      {/snippet}
    </Field>
    <Field label="Invalid" error="Up to 10 tags.">
      {#snippet children(control)}
        <TagInput {...control} name="invalid" controller={tagsController} />
      {/snippet}
    </Field>
    <Field label="Disabled">
      {#snippet children(control)}
        <TagInput {...control} name="disabled" controller={tagsController} disabled />
      {/snippet}
    </Field>
    <Field label="Readonly">
      {#snippet children(control)}
        <TagInput {...control} name="readonly" controller={tagsController} readonly />
      {/snippet}
    </Field>
    <Field label="Small">
      {#snippet children(control)}
        <TagInput {...control} name="small" controller={tagsController} controlSize="sm" />
      {/snippet}
    </Field>
    <Field label="Large">
      {#snippet children(control)}
        <TagInput {...control} name="large" controller={tagsController} controlSize="lg" />
      {/snippet}
    </Field>
    <div class="narrow">
      <Field label="A long tag wraps">
        {#snippet children(control)}
          <TagInput {...control} name="long" controller={longTagController} />
        {/snippet}
      </Field>
    </div>
  </div>
</Story>

<Story
  name="Chips"
  parameters={{
    docs: {
      description: {
        story:
          "Each chip is a native checkbox under the group's legend, so Tab, Space and assistive technology work as for any checkbox. The controller holds the chosen values in the order of choice and may refuse one, which the chip then takes back; the form receives them in the options' order. A disabled group dims its well and keeps its choice visible.",
      },
    },
  }}
  asChild
>
  <div class="form">
    <ChipGroup
      legend="Genres"
      hint="Up to 10."
      name="genres"
      options={genreOptions}
      controller={someGenresController}
    />
    <ChipGroup legend="Accent" name="accent" tone="accent" options={genreOptions} controller={chosenGenresController} />
    <ChipGroup
      legend="Invalid"
      error="Up to 10 genres."
      name="invalid"
      options={genreOptions}
      controller={chosenGenresController}
    />
    <div class="narrow">
      <ChipGroup legend="A long label wraps" name="long" options={longGenreOptions} />
    </div>
    <ChipGroup legend="Disabled" name="disabled" options={genreOptions} controller={chosenGenresController} disabled />
  </div>
</Story>

<Story
  name="Searchable chips"
  globals={reviewStoryGlobals.desktop}
  parameters={{
    docs: {
      description: {
        story:
          "A `searchLabel` opens the well with a search line. It shows only the chips whose label holds the search, whatever their case and accents, and never changes the choice: a chosen chip the search hides stays chosen, and the form still sends it. Enter never submits the form from the search, and Escape empties it before it closes a dialog. Options that name a section run under its title, a divider apart, and a long list scrolls under the search past an open select's height.",
      },
    },
  }}
  asChild
>
  <div class="form">
    <ChipGroup
      legend="Genres"
      hint="Up to 10."
      name="searchable"
      searchLabel="Search genres"
      tone="accent"
      options={sectionedGenreOptions}
      controller={sectionedGenresController}
    />
    <ChipGroup
      legend="Searched"
      name="searched"
      searchLabel="Search genres"
      tone="accent"
      options={genreOptions}
      controller={searchedGenresController}
    />
    <ChipGroup
      legend="Nothing matches"
      name="missed"
      searchLabel="Search genres"
      tone="accent"
      options={genreOptions}
      controller={missedGenresController}
    />
  </div>
</Story>

<Story
  name="Searchable chips on a phone"
  exportName="SearchableChipsPhone"
  globals={reviewStoryGlobals.mobile}
  parameters={{
    docs: {
      description: {
        story:
          "On a narrow screen, a searchable group keeps only its choice in the form, as badges, or its placeholder while nothing is chosen. Tapping it opens the search and the chips over the whole screen.",
      },
    },
  }}
  asChild
>
  <div class="form">
    <ChipGroup
      legend="Genres"
      hint="Up to 10."
      name="phone"
      searchLabel="Search genres"
      tone="accent"
      options={sectionedGenreOptions}
      controller={sectionedGenresController}
    />
    <ChipGroup
      legend="Nothing chosen"
      name="phone-empty"
      searchLabel="Search genres"
      tone="accent"
      options={sectionedGenreOptions}
      controller={noGenresController}
    />
  </div>
</Story>

<Story
  name="Searchable chips on a phone, open"
  exportName="SearchableChipsPhoneOpen"
  globals={reviewStoryGlobals.mobile}
  asChild
>
  <div class="form">
    <ChipGroup
      legend="Genres"
      name="phone-open"
      searchLabel="Search genres"
      tone="accent"
      options={sectionedGenreOptions}
      controller={openGenresController}
    />
  </div>
</Story>

<Story
  name="Disabled with an error"
  parameters={{
    docs: {
      description: {
        story:
          "A field disabled while it still shows an error keeps its error look, as a form disabled while it saves keeps the refusal it shows.",
      },
    },
  }}
  asChild
>
  <div class="form">
    <Field label="Title" error="Give the project a title.">
      {#snippet children(control)}<Input {...control} disabled />{/snippet}
    </Field>
    <Field label="Tags" error="Up to 10 tags.">
      {#snippet children(control)}
        <TagInput {...control} name="disabled-tags" controller={tagsController} disabled />
      {/snippet}
    </Field>
    <Field label="Logo" error="Choose an image under 256 KiB.">
      {#snippet children(control)}<FileInput {...control} controller={coverController} disabled />{/snippet}
    </Field>
    <ChipGroup
      legend="Genres"
      error="Up to 10 genres."
      name="disabled-genres"
      options={genreOptions}
      controller={chosenGenresController}
      disabled
    />
    <Field label="Visibility" error="Choose who sees the project.">
      {#snippet children(control)}
        <Select {...control} controller={disabledVisibilityController} options={visibilityOptions} disabled />
      {/snippet}
    </Field>
    <Field label="Language" error="Choose a language.">
      {#snippet children(control)}
        <Combobox {...control} controller={disabledLanguageController} options={languageOptions} disabled />
      {/snippet}
    </Field>
  </div>
</Story>

<Story name="Validation summary" asChild>
  <form class="form" onsubmit={(event) => event.preventDefault()}>
    <ErrorSummary
      title="Check these fields"
      errors={[
        { id: "display-name", href: "#invalid-display-name", message: "Enter a display name." },
        { id: "visibility", href: "#invalid-visibility", message: "Choose who can see your project." },
      ]}
    />
    <Field controlId="invalid-display-name" label="Display name" error="Enter a display name." required>
      {#snippet children(control)}
        <Input {...control} invalid />
      {/snippet}
    </Field>
    <Field controlId="invalid-visibility" label="Visibility" error="Choose who can see your project." required>
      {#snippet children(control)}
        <Select
          {...control}
          controller={invalidVisibilityController}
          options={visibilityOptions}
          placeholder="Select visibility"
          invalid
        />
      {/snippet}
    </Field>
    <FormActions><Button type="submit">Save changes</Button></FormActions>
  </form>
</Story>

<Story name="Validation on raised surface" asChild>
  <div class="form">
    <Card>
      <Field label="Project name" error="Enter a project name." required>
        {#snippet children(control)}
          <Input {...control} invalid />
        {/snippet}
      </Field>
    </Card>
  </div>
</Story>

{#snippet searchField()}
  <Input type="search" aria-label="Search projects" placeholder="Search">
    {#snippet startAdornment()}<SearchIcon size="var(--icon-size-sm)" aria-hidden="true" />{/snippet}
  </Input>
{/snippet}

<Story name="Control row" asChild>
  <div class="control-row">
    {@render searchField()}
    <IconButton label="Filter projects" variant="outline" tone="neutral">
      <ListFilter size="var(--icon-size-sm)" aria-hidden="true" />
    </IconButton>
    <Button>Create a project</Button>
  </div>
</Story>

{#snippet surfaces()}
  <div class="surfaces">
    <figure>
      <figcaption>On the canvas</figcaption>
      {@render searchField()}
    </figure>
    <figure>
      <figcaption>On a sticky bar</figcaption>
      <StickyBar edge="start">{@render searchField()}</StickyBar>
    </figure>
    <figure>
      <figcaption>In a card</figcaption>
      <Card>{@render searchField()}</Card>
    </figure>
    <figure>
      <figcaption>In a dialog</figcaption>
      <Dialog controller={surfaceDialogController} title="Find a project" modal={false}>{@render searchField()}</Dialog>
    </figure>
  </div>
{/snippet}

<Story
  name="Surfaces"
  globals={reviewStoryGlobals.desktop}
  parameters={{
    docs: {
      description: {
        story:
          "A field outside an island, on the canvas or a sticky bar, takes a ghost card's ring, so it stays in view. In a card, a dialog or another island, the island's tone carries the well, and only focus and errors outline it.",
      },
    },
  }}
  asChild
>
  {@render surfaces()}
</Story>

<Story name="Surfaces on a phone" exportName="SurfacesPhone" globals={reviewStoryGlobals.mobile} asChild>
  {@render surfaces()}
</Story>

<Story name="Adornments" asChild>
  <div class="adornment-grid">
    <Field label="Search">
      {#snippet children(control)}
        <Input {...control} placeholder="Search records">
          {#snippet startAdornment()}
            <SearchIcon size="var(--icon-size-sm)" aria-hidden="true" />
          {/snippet}
          {#snippet endAdornment()}
            <kbd>⌘ K</kbd>
          {/snippet}
        </Input>
      {/snippet}
    </Field>
    <Field label="Summary">
      {#snippet children(control)}
        <Textarea {...control} rows={4} placeholder="Add supporting details">
          {#snippet startAdornment()}
            <span>Plain text supported</span>
          {/snippet}
          {#snippet endAdornment()}
            <span class="count">0 / 500</span>
          {/snippet}
        </Textarea>
      {/snippet}
    </Field>
  </div>
</Story>

<Story name="Passwords" asChild>
  <div class="adornment-grid">
    <Field label="Password" required>
      {#snippet labelActions()}<Button href="#reset" variant="text" tone="brand" size="sm">Forgot password?</Button
        >{/snippet}
      {#snippet children(control)}
        <PasswordInput {...control} controller={hiddenPasswordController} value="correct horse battery" />
      {/snippet}
    </Field>
    <Field label="New password" hint="Use at least 12 characters." required>
      {#snippet children(control)}
        <PasswordInput {...control} controller={shownPasswordController} value="correct horse battery" />
      {/snippet}
    </Field>
    <Field label="Confirm new password" error="The passwords do not match." required>
      {#snippet children(control)}
        <PasswordInput {...control} controller={hiddenPasswordController} value="correct horse" />
      {/snippet}
    </Field>
    <Field label="Current password">
      {#snippet children(control)}
        <PasswordInput {...control} controller={hiddenPasswordController} value="correct horse" disabled />
      {/snippet}
    </Field>
  </div>
</Story>

<Story name="Choices" asChild>
  <Stack gap="6">
    <Fieldset legend="Notifications" description="Choose persistent preferences with native controls.">
      <Checkbox
        controller={productUpdatesController}
        label="Product updates"
        description="Occasional release and maintenance notes."
      />
      <Switch
        controller={desktopAlertsController}
        label="Desktop alerts"
        description="Show an alert while this page is in the background."
      />
    </Fieldset>
    <RadioGroup
      legend="Density"
      controller={densityController}
      orientation="horizontal"
      options={[
        { value: "compact", label: "Compact" },
        { value: "comfortable", label: "Comfortable" },
        { value: "spacious", label: "Spacious", disabled: true },
      ]}
    />
    <Slider controller={scaleController} label="Preview scale" min={50} max={150} />
  </Stack>
</Story>

<Story name="Searchable selection" parameters={{ docs: { story: { inline: false, height: "440px" } } }} asChild>
  <div class="narrow">
    <Field label="Language" hint="Type to filter the available options.">
      {#snippet children(control)}
        <Combobox
          {...control}
          name="language"
          placeholder="Search languages"
          controller={languageController}
          options={languageOptions}
          maxMenuHeight="calc(var(--control-height-sm) * 5)"
        />
      {/snippet}
    </Field>
  </div>
</Story>

<Story name="Open selection" parameters={{ docs: { story: { inline: false, height: "360px" } } }} asChild>
  <div class="narrow">
    <Field label="Visibility">
      {#snippet children(control)}
        <Select {...control} controller={openVisibilityController} options={visibilityOptions} allowDeselect />
      {/snippet}
    </Field>
  </div>
</Story>

<Story
  name="Open selection without a value"
  parameters={{ docs: { story: { inline: false, height: "360px" } } }}
  asChild
>
  <div class="narrow">
    <Field label="Visibility">
      {#snippet children(control)}
        <Select {...control} controller={openUnsetVisibilityController} options={visibilityOptions} />
      {/snippet}
    </Field>
  </div>
</Story>

<Story
  name="Open selection over content"
  parameters={{
    docs: {
      description: {
        story:
          "An open list is frosted glass that continues its focused field: what lies behind it shows through, blurred and dimmed.",
      },
      story: { inline: false, height: "420px" },
    },
  }}
  asChild
>
  <div class="over-content">
    <StickyBar edge="start">
      <div class="over-content-bar">
        <Select aria-label="Sort by" controller={overContentBarController} options={visibilityOptions} />
      </div>
    </StickyBar>
    <div class="over-content-cards">
      {#each ["The harbor lights", "The cartographer", "Salt and ash", "Notebooks"] as title (title)}
        <Card surface="ghost">
          <Stack gap="2">
            <strong>{title}</strong>
            <span>A mapmaker who only draws places that no longer exist is hired to chart a town.</span>
            <Button size="sm">Open</Button>
          </Stack>
        </Card>
      {/each}
    </div>
  </div>
</Story>

<Story name="Composition" asChild>
  <div class="composition-grid">
    <Field>
      {#snippet children(control)}
        <Input {...control} aria-label="Quick search" placeholder="Field without a visible label" />
      {/snippet}
    </Field>

    <Field hint="Choose the selected option again to clear the value.">
      {#snippet label()}
        <span class="label-with-icon">
          <LockIcon size="var(--icon-size-sm)" aria-hidden="true" />
          Visibility
        </span>
      {/snippet}
      {#snippet children(control)}
        <Select {...control} controller={composedVisibilityController} options={visibilityOptions} allowDeselect>
          {#snippet renderOption(option)}
            <span class="option-with-icon">
              {#if option.value === "private"}
                <LockIcon size="var(--icon-size-sm)" aria-hidden="true" />
              {:else}
                <UsersIcon size="var(--icon-size-sm)" aria-hidden="true" />
              {/if}
              {option.label}
            </span>
          {/snippet}
        </Select>
      {/snippet}
    </Field>

    <Checkbox controller={compactNavigationController}>
      {#snippet label()}
        <span>Use <strong>compact</strong> navigation</span>
      {/snippet}
      {#snippet description()}
        <span>Composition can include inline markup and components.</span>
      {/snippet}
    </Checkbox>
  </div>
</Story>

<style>
  .control-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    gap: var(--space-3);
    max-inline-size: var(--layout-container-sm);
  }

  .form {
    display: grid;
    gap: var(--space-4);
    inline-size: min(100%, var(--layout-container-sm));
  }
  .surfaces {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--size-24) * 2)), 1fr));
    align-items: start;
    gap: var(--space-6);
    inline-size: 100%;
  }
  .surfaces figure {
    display: grid;
    gap: var(--space-2);
    margin: 0;
  }
  .surfaces figcaption {
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }
  /* The dialog opens in place, non-modal, so it sits beside the other surfaces. */
  .surfaces :global(dialog) {
    position: static;
    margin: 0;
    inline-size: auto;
  }
  .narrow {
    inline-size: min(100%, calc(var(--size-20) * 3));
  }
  .over-content {
    display: grid;
    gap: var(--space-4);
    inline-size: min(100%, var(--layout-container-sm));
  }
  .over-content-bar {
    padding-block: var(--space-2);
  }
  .over-content-cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-4);
  }
  .adornment-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--size-24) * 2)), 1fr));
    align-items: start;
    gap: var(--space-6);
    inline-size: 100%;
  }
  .composition-grid {
    display: grid;
    align-items: start;
    gap: var(--space-6);
    inline-size: min(100%, var(--layout-container-sm));
  }
  .label-with-icon,
  .option-with-icon {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
  }
  :global(kbd) {
    border: var(--border-width-thin) solid var(--color-border-default);
    border-radius: var(--radius-sm);
    background: var(--color-action-neutral);
    padding: var(--space-1) var(--space-2);
    color: var(--color-text-secondary);
    font-size: var(--font-size-xs);
    font-family: var(--font-family-mono);
  }
  .count {
    margin-inline-start: auto;
  }
  /* A chosen image sits above its field. */
  .previewed {
    display: grid;
    gap: var(--space-2);
  }
  .preview {
    display: block;
    border-radius: var(--radius-sm);
    background: var(--color-ink-brand);
    inline-size: calc(var(--size-12) * 1.5);
    block-size: var(--size-12);
  }
</style>
