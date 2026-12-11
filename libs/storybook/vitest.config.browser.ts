import { join } from 'node:path'
import { browserTestPreset } from '@repobuddy/vitest/config'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import tailwindcss from '@tailwindcss/vite'
import { storybookVis } from 'storybook-addon-vis/vitest-plugin'
import { defineProject } from 'vitest/config'

export default defineProject({
	plugins: [
		tailwindcss(),
		storybookTest({ configDir: join(import.meta.dirname, '.storybook') }),
		storybookVis(),
		// Vitest 5 resolves browser mode in an `enforce: 'pre'` plugin,
		// so the preset must also run in the `pre` phase to enable it in time.
		{ ...browserTestPreset(), enforce: 'pre' }
	],
	optimizeDeps: {
		include: [
			'react/jsx-dev-runtime',
			'@storybook/react-vite',
			'storybook-addon-vis/vitest-setup',
			'@storybook/addon-docs/blocks',
			'storybook/theming',
			'storybook/theming/emotion',
			'react',
			'@storybook-community/storybook-dark-mode',
			'@just-web/css'
		]
	},
	test: {
		name: 'sb:browser',
		setupFiles: ['.storybook/vitest.setup.ts']
	}
})
