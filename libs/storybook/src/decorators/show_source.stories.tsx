import dedent from 'dedent'
import { expect } from 'storybook/test'
import { themes } from 'storybook/theming'
import { twJoin } from 'tailwind-merge'
import { defineDocsParam } from '#repobuddy/storybook'
import { showSource, withStoryCard } from '#repobuddy/storybook/preview'
import preview from '../../.storybook/preview'

// Simple demo component for testing the decorator
const DemoComponent = ({ text = 'Hello World' }: { text?: string }) => (
	<div className="rbsb:p-4 rbsb:text-black rbsb:dark:text-white rbsb:bg-gray-100 rbsb:dark:bg-gray-500 rbsb:rounded">
		{text}
	</div>
)

const meta = preview.meta({
	title: 'decorators/showSource',
	tags: ['version:2.22', '!snapshot'],
	render: () => <></>
})

export const ShowDocsSourceCode = meta.story({
	name: 'Show docs.source.code',
	tags: ['use-case'],
	parameters: {
		docs: {
			source: {
				code: `() => /* from docs.source.code */ <DemoComponent text="Hello World" />`
			}
		}
	},
	decorators: [
		withStoryCard({
			content: (
				<p>
					When <code>docs.source.code</code> is provided, the decorator will show it by default.
				</p>
			)
		}),
		showSource({
			source: dedent`{
			parameters: defineDocsParam({
				source: {
					code: '() => /* from docs.source.code */ <DemoComponent text="Hello World" />'
				}
			}),
			decorators: [showSource()]
		}`
		}),
		showSource()
	]
})

export const ShowStorySource = meta.story({
	tags: ['use-case'],
	decorators: [
		withStoryCard({
			content: <p>When no `source` is provided, the decorator will use the original source code of the story.</p>
		}),
		showSource()
	]
})

export const WithLanguageJson = meta.story({
	name: 'With docs.source.language: json',
	parameters: defineDocsParam({
		source: {
			code: '{ "hello": "world" }',
			language: 'json'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>docs.source.language</code> to specify the language of the source code.
				</p>
			)
		}),
		showSource({
			source: dedent`{
			  parameters: defineDocsParam({
				source: {
					code: '{ "hello": "world" }',
					language: 'json'
				}
			  }),
			  decorators: [showSource()]
			}`
		}),
		showSource()
	]
})

export const WithLanguageMd = meta.story({
	name: 'With docs.source.language: md',
	parameters: defineDocsParam({
		source: {
			code: 'This is a `markdown` text',
			language: 'md'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>docs.source.language</code> to specify the language of the source code.
				</p>
			)
		}),
		showSource({
			source: dedent`{
				parameters: defineDocsParam({
					source: {
						code: 'This is a \`markdown\` text',
						language: 'md'
					}
				}),
				decorators: [showSource()]
			}`
		}),
		showSource()
	]
})

export const WithDocsTheme = meta.story({
	name: 'With docs.theme: dark',
	parameters: defineDocsParam({
		source: {
			code: '<div>Hello, World!</div>'
		},
		theme: themes.dark
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>docs.theme</code> to specify the theme of the source code.
				</p>
			)
		}),
		showSource({
			source: dedent`{
				parameters: defineDocsParam({
					source: {
						code: '<div>Hello, World!</div>',
						theme: themes.dark
					}
				}),
				decorators: [showSource()]
			}`
		}),
		showSource()
	]
})

export const LanguageJson = meta.story({
	name: 'language: json',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story:
				'Use the `language` option on `showSource()` to override the syntax highlighting language, regardless of `docs.source.language`.'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>language</code> to override the syntax highlighting language for the source code card.
				</p>
			)
		}),
		showSource({
			source: `showSource({ language: 'json', source: '{ "hello": "world" }' })`
		}),
		showSource({ language: 'json', source: '{ "hello": "world" }' })
	]
})

export const LanguageMd = meta.story({
	name: 'language: md',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the `language` option on `showSource()` to render source with Markdown syntax highlighting.'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>language: 'md'</code> to highlight Markdown source.
				</p>
			)
		}),
		showSource({
			source: `showSource({ language: 'md', source: '# Hello\\n\\nThis is **markdown**.' })`
		}),
		showSource({ language: 'md', source: '# Hello\n\nThis is **markdown**.' })
	]
})

export const LanguageHtml = meta.story({
	name: 'language: html',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the `language` option on `showSource()` to render source with HTML syntax highlighting.'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>language: 'html'</code> to highlight HTML source.
				</p>
			)
		}),
		showSource({
			source: `showSource({ language: 'html', source: '<div class="hello">Hello, World!</div>' })`
		}),
		showSource({
			language: 'html',
			source: '<div class="hello">Hello, World!</div>'
		})
	]
})

export const LanguageCss = meta.story({
	name: 'language: css',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the `language` option on `showSource()` to render source with CSS syntax highlighting.'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>language: 'css'</code> to highlight CSS source.
				</p>
			)
		}),
		showSource({
			source: `showSource({ language: 'css', source: '.hello { color: red; font-size: 1rem; }' })`
		}),
		showSource({
			language: 'css',
			source: '.hello { color: red; font-size: 1rem; }'
		})
	]
})

export const LanguageJs = meta.story({
	name: 'language: js',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the `language` option on `showSource()` to render source with JavaScript syntax highlighting.'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>language: 'js'</code> to highlight JavaScript source.
				</p>
			)
		}),
		showSource({
			source: `showSource({ language: 'js', source: 'const greet = (name) => "Hello, " + name + "!"' })`
		}),
		showSource({
			language: 'js',
			source: 'const greet = (name) => "Hello, " + name + "!"'
		})
	]
})

export const LanguageTs = meta.story({
	name: 'language: ts',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the `language` option on `showSource()` to render source with TypeScript syntax highlighting.'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>language: 'ts'</code> to highlight TypeScript source.
				</p>
			)
		}),
		showSource({
			source: `showSource({ language: 'ts', source: 'const greet = (name: string): string => "Hello, " + name + "!"' })`
		}),
		showSource({
			language: 'ts',
			source: 'const greet = (name: string): string => "Hello, " + name + "!"'
		})
	]
})

export const ShowOriginalSource = meta.story({
	name: 'showOriginalSource: true',
	tags: ['props'],
	parameters: {
		docs: {
			source: {
				code: `() => <DemoComponent text="Hello World" />`
			}
		}
	},
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>showOriginalSource: true</code> to show the source code of the story instead of the one in{' '}
					<code>docs.source.code</code>.
				</p>
			)
		}),
		showSource({ showOriginalSource: true })
	]
})

export const WithClassNameString = meta.story({
	name: 'className: string',
	tags: ['props'],
	parameters: defineDocsParam({
		source: {
			code: '<div>Hello, World!</div>'
		},
		description: {
			story: 'Demonstrates using className as a string to add custom styling'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>className</code> as a string to add custom styling to the source code card.
				</p>
			)
		}),
		showSource({
			className: 'rbsb:bg-blue-500 rbsb:dark:bg-blue-900'
		})
	]
})

export const WithClassNameFunction = meta.story({
	name: 'className: function',
	tags: ['props'],
	parameters: defineDocsParam({
		source: {
			code: '<div>Hello, World!</div>'
		},
		description: {
			story: 'Demonstrates using className as a function to conditionally apply styles based on state'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>className</code> as a function to add custom styling to the source code card.
				</p>
			)
		}),
		showSource({
			className: ({ defaultClassName }) => {
				return `${defaultClassName} rbsb:border-2 rbsb:border-purple-500 rbsb:dark:border-purple-400 rbsb:rounded-full`
			}
		})
	]
})

export const WithClassNameConditional = meta.story({
	name: 'className: conditional function',
	tags: ['props'],
	parameters: defineDocsParam({
		source: {
			code: '<div>Hello, World!</div>'
		},
		description: {
			story: 'Demonstrates using className function to access state and apply conditional styles'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>className</code> as a function to add custom styling to the source code card.
				</p>
			)
		}),
		showSource({
			className: ({ defaultClassName, appearance }) => {
				return twJoin(
					defaultClassName,
					appearance === 'source'
						? 'rbsb:border-2 rbsb:border-blue-500 rbsb:ring-2 rbsb:ring-blue-200 rbsb:dark:ring-blue-800'
						: 'rbsb:border-2 rbsb:rounded-lg'
				)
			}
		})
	]
})

export const WithSourceString = meta.story({
	name: 'source: string',
	tags: ['use-case', 'props'],
	decorators: [
		withStoryCard({
			content: (
				<p>
					Pass <code>source</code> as a string to the decorator to override the displayed source code.
				</p>
			)
		}),
		showSource({ source: `() => 'custom source'` })
	]
})

export const WithSourceFunction = meta.story({
	name: 'source: function',
	tags: ['use-case', 'props'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Hello World" />'
		},
		description: {
			story: 'Pass source as a function (originalSource) => string to transform the story source before displaying.'
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Pass <code>source</code> as a function to transform the original source. The function receives the
					story&apos;s source and returns the code to display.
				</p>
			)
		}),
		showSource({
			source: dedent`{
				parameters: defineDocsParam({
					source: {
						code: '() => <DemoComponent text="Hello World" />'
					}
				}),
				decorators: [showSource({
					source: (original) => \`
					// Wrapped by source function
					$\{original ?? ''}
					// End of transformed source\`
				})]
			}`
		}),
		showSource({
			source: (original) => dedent`// Wrapped by source function
			${original ?? ''}
			// End of transformed source`
		})
	]
})

export const PlacementBefore = meta.story({
	name: 'placement: before',
	tags: ['props'],
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>placement: 'before'</code> (default) to display the source code card above the story output.
				</p>
			)
		}),
		showSource({
			placement: 'before',
			source: 'Source shown before the story'
		})
	],
	render: () => <DemoComponent text="Story content" />
})

export const PlacementAfter = meta.story({
	name: 'placement: after',
	tags: ['props'],
	parameters: defineDocsParam({
		description: {
			story: "Use `placement: 'after'` to show the source code below the rendered story."
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>placement: 'after'</code> to display the source code card below the story output.
				</p>
			)
		}),
		showSource({ placement: 'after', source: 'Source shown after the story' })
	],
	render: () => <DemoComponent text="Story content" />
})

export const DataTestId = meta.story({
	name: 'data-testid',
	tags: ['props', 'unit', '!test'],
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>data-testid</code> to add a test identifier to the source card.
				</p>
			)
		}),
		showSource({
			source: 'Source card with data-testid',
			'data-testid': 'show-source-card'
		})
	],
	render: () => <DemoComponent text="Story content" />,
	play: async ({ canvas }) => {
		const section = canvas.getByTestId('show-source-card')
		await expect(section).toBeInTheDocument()
	}
})

export const TwoShowSourceBefore = meta.story({
	name: "two showSource (placement: 'before')",
	tags: ['unit', 'snapshot'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Story content" />'
		},
		description: {
			story:
				"With two showSource(placement: 'before'), cards are rendered in decorator order: first source card, second source card, then the story."
		}
	}),
	decorators: [
		showSource({ source: '// First source block before the story' }),
		showSource({ source: '// Second source block before the story' })
	],
	render: () => <DemoComponent text="Story content" />
})

export const TwoShowSourceAfter = meta.story({
	name: "two showSource (placement: 'after')",
	tags: ['unit', 'snapshot'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Story content" />'
		},
		description: {
			story:
				"With two showSource({ placement: 'after' }), order is: story first, then first source card, then second source card."
		}
	}),
	decorators: [
		showSource({
			source: '// First source block after the story',
			placement: 'after'
		}),
		showSource({
			source: '// Second source block after the story',
			placement: 'after'
		})
	],
	render: () => <DemoComponent text="Story content" />
})

export const TwoWithStoryCardTwoShowSource = meta.story({
	name: 'two withStoryCard + two showSource',
	tags: ['unit', 'snapshot'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Story content" />'
		},
		description: {
			story:
				"Cards render in decorator order: First card (withStoryCard), source before (showSource placement: 'before'), second card (withStoryCard), story, then source after (showSource placement: 'after')."
		}
	}),
	decorators: [
		withStoryCard({
			title: 'First card',
			content: <p>This card should appear first.</p>
		}),
		showSource({ source: '// Source shown before the Second card' }),
		withStoryCard({
			title: 'Second card',
			content: <p>This card should appear after the first source.</p>
		}),
		showSource({ source: '// Source shown after the Second card' })
	],
	render: () => <DemoComponent text="Story content" />
})
