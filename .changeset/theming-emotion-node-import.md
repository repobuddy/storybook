---
'@repobuddy/storybook': patch
---

Fix importing `@repobuddy/storybook` in plain Node under Storybook 11. `ThemeProvider` and `convert` are now imported from `storybook/theming/emotion`, because a plain Node import of `storybook/theming` resolves to the create entry, which lacks them.
