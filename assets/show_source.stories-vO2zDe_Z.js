import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as t,Et as n,bt as r,en as i,gt as a,n as o,r as s}from"./iframe-DnpsqpdP.js";import{n as c,t as l}from"./dedent-PcFMyqnX.js";import{_ as u,t as d}from"./src-BIAZgFln.js";import{f,p,r as m,s as h,t as g}from"./preview-C2SzjVst.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{t(),c(),r(),f(),d(),g(),o(),_=a(),i(),{expect:v}=__STORYBOOK_MODULE_TEST__,y=({text:e=`Hello World`})=>(0,_.jsx)(`div`,{className:`rbsb:p-4 rbsb:text-black rbsb:dark:text-white rbsb:bg-gray-100 rbsb:dark:bg-gray-500 rbsb:rounded`,children:e}),b=s.meta({title:`decorators/showSource`,tags:[`version:2.22`,`!snapshot`],render:()=>(0,_.jsx)(_.Fragment,{})}),x=b.story({name:`Show docs.source.code`,tags:[`use-case`],parameters:{docs:{source:{code:`() => /* from docs.source.code */ <DemoComponent text="Hello World" />`}}},decorators:[m({content:(0,_.jsxs)(`p`,{children:[`When `,(0,_.jsx)(`code`,{children:`docs.source.code`}),` is provided, the decorator will show it by default.`]})}),h({source:l`{
			parameters: defineDocsParam({
				source: {
					code: '() => /* from docs.source.code */ <DemoComponent text="Hello World" />'
				}
			}),
			decorators: [showSource()]
		}`}),h()]}),S=b.story({tags:[`use-case`],decorators:[m({content:(0,_.jsx)(`p`,{children:"When no `source` is provided, the decorator will use the original source code of the story."})}),h()]}),C=b.story({name:`With docs.source.language: json`,parameters:u({source:{code:`{ "hello": "world" }`,language:`json`}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`docs.source.language`}),` to specify the language of the source code.`]})}),h({source:l`{
			  parameters: defineDocsParam({
				source: {
					code: '{ "hello": "world" }',
					language: 'json'
				}
			  }),
			  decorators: [showSource()]
			}`}),h()]}),w=b.story({name:`With docs.source.language: md`,parameters:u({source:{code:"This is a `markdown` text",language:`md`}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`docs.source.language`}),` to specify the language of the source code.`]})}),h({source:l`{
				parameters: defineDocsParam({
					source: {
						code: 'This is a \`markdown\` text',
						language: 'md'
					}
				}),
				decorators: [showSource()]
			}`}),h()]}),T=b.story({name:`With docs.theme: dark`,parameters:u({source:{code:`<div>Hello, World!</div>`},theme:n.dark}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`docs.theme`}),` to specify the theme of the source code.`]})}),h({source:l`{
				parameters: defineDocsParam({
					source: {
						code: '<div>Hello, World!</div>',
						theme: themes.dark
					}
				}),
				decorators: [showSource()]
			}`}),h()]}),E=b.story({name:`language: json`,tags:[`props`,`version:2.29`,`!version:2.22`],parameters:u({description:{story:"Use the `language` option on `showSource()` to override the syntax highlighting language, regardless of `docs.source.language`."}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`language`}),` to override the syntax highlighting language for the source code card.`]})}),h({source:`showSource({ language: 'json', source: '{ "hello": "world" }' })`}),h({language:`json`,source:`{ "hello": "world" }`})]}),D=b.story({name:`language: md`,tags:[`props`,`version:2.29`,`!version:2.22`],parameters:u({description:{story:"Use the `language` option on `showSource()` to render source with Markdown syntax highlighting."}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`language: 'md'`}),` to highlight Markdown source.`]})}),h({source:`showSource({ language: 'md', source: '# Hello\\n\\nThis is **markdown**.' })`}),h({language:`md`,source:`# Hello

This is **markdown**.`})]}),O=b.story({name:`language: html`,tags:[`props`,`version:2.29`,`!version:2.22`],parameters:u({description:{story:"Use the `language` option on `showSource()` to render source with HTML syntax highlighting."}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`language: 'html'`}),` to highlight HTML source.`]})}),h({source:`showSource({ language: 'html', source: '<div class="hello">Hello, World!</div>' })`}),h({language:`html`,source:`<div class="hello">Hello, World!</div>`})]}),k=b.story({name:`language: css`,tags:[`props`,`version:2.29`,`!version:2.22`],parameters:u({description:{story:"Use the `language` option on `showSource()` to render source with CSS syntax highlighting."}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`language: 'css'`}),` to highlight CSS source.`]})}),h({source:`showSource({ language: 'css', source: '.hello { color: red; font-size: 1rem; }' })`}),h({language:`css`,source:`.hello { color: red; font-size: 1rem; }`})]}),A=b.story({name:`language: js`,tags:[`props`,`version:2.29`,`!version:2.22`],parameters:u({description:{story:"Use the `language` option on `showSource()` to render source with JavaScript syntax highlighting."}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`language: 'js'`}),` to highlight JavaScript source.`]})}),h({source:`showSource({ language: 'js', source: 'const greet = (name) => "Hello, " + name + "!"' })`}),h({language:`js`,source:`const greet = (name) => "Hello, " + name + "!"`})]}),j=b.story({name:`language: ts`,tags:[`props`,`version:2.29`,`!version:2.22`],parameters:u({description:{story:"Use the `language` option on `showSource()` to render source with TypeScript syntax highlighting."}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`language: 'ts'`}),` to highlight TypeScript source.`]})}),h({source:`showSource({ language: 'ts', source: 'const greet = (name: string): string => "Hello, " + name + "!"' })`}),h({language:`ts`,source:`const greet = (name: string): string => "Hello, " + name + "!"`})]}),M=b.story({name:`showOriginalSource: true`,tags:[`props`],parameters:{docs:{source:{code:`() => <DemoComponent text="Hello World" />`}}},decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`showOriginalSource: true`}),` to show the source code of the story instead of the one in`,` `,(0,_.jsx)(`code`,{children:`docs.source.code`}),`.`]})}),h({showOriginalSource:!0})]}),N=b.story({name:`className: string`,tags:[`props`],parameters:u({source:{code:`<div>Hello, World!</div>`},description:{story:`Demonstrates using className as a string to add custom styling`}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`className`}),` as a string to add custom styling to the source code card.`]})}),h({className:`rbsb:bg-blue-500 rbsb:dark:bg-blue-900`})]}),P=b.story({name:`className: function`,tags:[`props`],parameters:u({source:{code:`<div>Hello, World!</div>`},description:{story:`Demonstrates using className as a function to conditionally apply styles based on state`}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`className`}),` as a function to add custom styling to the source code card.`]})}),h({className:({defaultClassName:e})=>`${e} rbsb:border-2 rbsb:border-purple-500 rbsb:dark:border-purple-400 rbsb:rounded-full`})]}),F=b.story({name:`className: conditional function`,tags:[`props`],parameters:u({source:{code:`<div>Hello, World!</div>`},description:{story:`Demonstrates using className function to access state and apply conditional styles`}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`className`}),` as a function to add custom styling to the source code card.`]})}),h({className:({defaultClassName:e,appearance:t})=>p(e,t===`source`?`rbsb:border-2 rbsb:border-blue-500 rbsb:ring-2 rbsb:ring-blue-200 rbsb:dark:ring-blue-800`:`rbsb:border-2 rbsb:rounded-lg`)})]}),I=b.story({name:`source: string`,tags:[`use-case`,`props`],decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Pass `,(0,_.jsx)(`code`,{children:`source`}),` as a string to the decorator to override the displayed source code.`]})}),h({source:`() => 'custom source'`})]}),L=b.story({name:`source: function`,tags:[`use-case`,`props`],parameters:u({source:{code:`() => <DemoComponent text="Hello World" />`},description:{story:`Pass source as a function (originalSource) => string to transform the story source before displaying.`}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Pass `,(0,_.jsx)(`code`,{children:`source`}),` as a function to transform the original source. The function receives the story's source and returns the code to display.`]})}),h({source:l`{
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
			}`}),h({source:e=>l`// Wrapped by source function
			${e??``}
			// End of transformed source`})]}),R=b.story({name:`placement: before`,tags:[`props`],decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`placement: 'before'`}),` (default) to display the source code card above the story output.`]})}),h({placement:`before`,source:`Source shown before the story`})],render:()=>(0,_.jsx)(y,{text:`Story content`})}),z=b.story({name:`placement: after`,tags:[`props`],parameters:u({description:{story:"Use `placement: 'after'` to show the source code below the rendered story."}}),decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`placement: 'after'`}),` to display the source code card below the story output.`]})}),h({placement:`after`,source:`Source shown after the story`})],render:()=>(0,_.jsx)(y,{text:`Story content`})}),B=b.story({name:`data-testid`,tags:[`props`,`unit`,`!test`],decorators:[m({content:(0,_.jsxs)(`p`,{children:[`Use `,(0,_.jsx)(`code`,{children:`data-testid`}),` to add a test identifier to the source card.`]})}),h({source:`Source card with data-testid`,"data-testid":`show-source-card`})],render:()=>(0,_.jsx)(y,{text:`Story content`}),play:async({canvas:e})=>{let t=e.getByTestId(`show-source-card`);await v(t).toBeInTheDocument()}}),V=b.story({name:`two showSource (placement: 'before')`,tags:[`unit`,`snapshot`],parameters:u({source:{code:`() => <DemoComponent text="Story content" />`},description:{story:`With two showSource(placement: 'before'), cards are rendered in decorator order: first source card, second source card, then the story.`}}),decorators:[h({source:`// First source block before the story`}),h({source:`// Second source block before the story`})],render:()=>(0,_.jsx)(y,{text:`Story content`})}),H=b.story({name:`two showSource (placement: 'after')`,tags:[`unit`,`snapshot`],parameters:u({source:{code:`() => <DemoComponent text="Story content" />`},description:{story:`With two showSource({ placement: 'after' }), order is: story first, then first source card, then second source card.`}}),decorators:[h({source:`// First source block after the story`,placement:`after`}),h({source:`// Second source block after the story`,placement:`after`})],render:()=>(0,_.jsx)(y,{text:`Story content`})}),U=b.story({name:`two withStoryCard + two showSource`,tags:[`unit`,`snapshot`],parameters:u({source:{code:`() => <DemoComponent text="Story content" />`},description:{story:`Cards render in decorator order: First card (withStoryCard), source before (showSource placement: 'before'), second card (withStoryCard), story, then source after (showSource placement: 'after').`}}),decorators:[m({title:`First card`,content:(0,_.jsx)(`p`,{children:`This card should appear first.`})}),h({source:`// Source shown before the Second card`}),m({title:`Second card`,content:(0,_.jsx)(`p`,{children:`This card should appear after the first source.`})}),h({source:`// Source shown after the Second card`})],render:()=>(0,_.jsx)(y,{text:`Story content`})}),W=[`ShowDocsSourceCode`,`ShowStorySource`,`WithLanguageJson`,`WithLanguageMd`,`WithDocsTheme`,`LanguageJson`,`LanguageMd`,`LanguageHtml`,`LanguageCss`,`LanguageJs`,`LanguageTs`,`ShowOriginalSource`,`WithClassNameString`,`WithClassNameFunction`,`WithClassNameConditional`,`WithSourceString`,`WithSourceFunction`,`PlacementBefore`,`PlacementAfter`,`DataTestId`,`TwoShowSourceBefore`,`TwoShowSourceAfter`,`TwoWithStoryCardTwoShowSource`],x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'Show docs.source.code',
	tags: ['use-case'],
	parameters: {
		docs: {
			source: {
				code: \`() => /* from docs.source.code */ <DemoComponent text="Hello World" />\`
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
			source: dedent\`{
			parameters: defineDocsParam({
				source: {
					code: '() => /* from docs.source.code */ <DemoComponent text="Hello World" />'
				}
			}),
			decorators: [showSource()]
		}\`
		}),
		showSource()
	]
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['use-case'],
	decorators: [
		withStoryCard({
			content: <p>When no \`source\` is provided, the decorator will use the original source code of the story.</p>
		}),
		showSource()
	]
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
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
			source: dedent\`{
			  parameters: defineDocsParam({
				source: {
					code: '{ "hello": "world" }',
					language: 'json'
				}
			  }),
			  decorators: [showSource()]
			}\`
		}),
		showSource()
	]
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'With docs.source.language: md',
	parameters: defineDocsParam({
		source: {
			code: 'This is a \`markdown\` text',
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
			source: dedent\`{
				parameters: defineDocsParam({
					source: {
						code: 'This is a \\\`markdown\\\` text',
						language: 'md'
					}
				}),
				decorators: [showSource()]
			}\`
		}),
		showSource()
	]
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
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
			source: dedent\`{
				parameters: defineDocsParam({
					source: {
						code: '<div>Hello, World!</div>',
						theme: themes.dark
					}
				}),
				decorators: [showSource()]
			}\`
		}),
		showSource()
	]
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'language: json',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story:
				'Use the \`language\` option on \`showSource()\` to override the syntax highlighting language, regardless of \`docs.source.language\`.'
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
			source: \`showSource({ language: 'json', source: '{ "hello": "world" }' })\`
		}),
		showSource({ language: 'json', source: '{ "hello": "world" }' })
	]
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'language: md',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the \`language\` option on \`showSource()\` to render source with Markdown syntax highlighting.'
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
			source: \`showSource({ language: 'md', source: '# Hello\\\\n\\\\nThis is **markdown**.' })\`
		}),
		showSource({ language: 'md', source: '# Hello\\n\\nThis is **markdown**.' })
	]
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'language: html',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the \`language\` option on \`showSource()\` to render source with HTML syntax highlighting.'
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
			source: \`showSource({ language: 'html', source: '<div class="hello">Hello, World!</div>' })\`
		}),
		showSource({
			language: 'html',
			source: '<div class="hello">Hello, World!</div>'
		})
	]
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'language: css',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the \`language\` option on \`showSource()\` to render source with CSS syntax highlighting.'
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
			source: \`showSource({ language: 'css', source: '.hello { color: red; font-size: 1rem; }' })\`
		}),
		showSource({
			language: 'css',
			source: '.hello { color: red; font-size: 1rem; }'
		})
	]
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'language: js',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the \`language\` option on \`showSource()\` to render source with JavaScript syntax highlighting.'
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
			source: \`showSource({ language: 'js', source: 'const greet = (name) => "Hello, " + name + "!"' })\`
		}),
		showSource({
			language: 'js',
			source: 'const greet = (name) => "Hello, " + name + "!"'
		})
	]
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'language: ts',
	tags: ['props', 'version:2.29', '!version:2.22'],
	parameters: defineDocsParam({
		description: {
			story: 'Use the \`language\` option on \`showSource()\` to render source with TypeScript syntax highlighting.'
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
			source: \`showSource({ language: 'ts', source: 'const greet = (name: string): string => "Hello, " + name + "!"' })\`
		}),
		showSource({
			language: 'ts',
			source: 'const greet = (name: string): string => "Hello, " + name + "!"'
		})
	]
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'showOriginalSource: true',
	tags: ['props'],
	parameters: {
		docs: {
			source: {
				code: \`() => <DemoComponent text="Hello World" />\`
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
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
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
				return \`\${defaultClassName} rbsb:border-2 rbsb:border-purple-500 rbsb:dark:border-purple-400 rbsb:rounded-full\`
			}
		})
	]
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showSource({ source: \`() => 'custom source'\` })
	]
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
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
			source: dedent\`{
				parameters: defineDocsParam({
					source: {
						code: '() => <DemoComponent text="Hello World" />'
					}
				}),
				decorators: [showSource({
					source: (original) => \\\`
					// Wrapped by source function
					$\\{original ?? ''}
					// End of transformed source\\\`
				})]
			}\`
		}),
		showSource({
			source: (original) => dedent\`// Wrapped by source function
			\${original ?? ''}
			// End of transformed source\`
		})
	]
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'placement: after',
	tags: ['props'],
	parameters: defineDocsParam({
		description: {
			story: "Use \`placement: 'after'\` to show the source code below the rendered story."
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
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...U.input.parameters?.docs?.source}}}})))()}G();export{B as DataTestId,k as LanguageCss,O as LanguageHtml,A as LanguageJs,E as LanguageJson,D as LanguageMd,j as LanguageTs,z as PlacementAfter,R as PlacementBefore,x as ShowDocsSourceCode,M as ShowOriginalSource,S as ShowStorySource,H as TwoShowSourceAfter,V as TwoShowSourceBefore,U as TwoWithStoryCardTwoShowSource,F as WithClassNameConditional,P as WithClassNameFunction,N as WithClassNameString,T as WithDocsTheme,C as WithLanguageJson,w as WithLanguageMd,L as WithSourceFunction,I as WithSourceString,W as __namedExportsOrder};