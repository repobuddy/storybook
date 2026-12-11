---
'@repobuddy/storybook': major
---

Move the browser-only components and decorators (`ShowHtml`, `SourceCode`, `SourceCodeCard`, `StoryCard`, `showSource`, `showDocSource`, `withStoryCard`) from `@repobuddy/storybook` to the new `@repobuddy/storybook/preview` entry, following the Storybook addon layout (`preview` for browser code, `manager` for the manager UI). The root entry now contains only code that is safe to import in plain Node, such as parameters, types, and test helpers.

Migration: change `import { showSource } from '@repobuddy/storybook'` to `import { showSource } from '@repobuddy/storybook/preview'`.
