import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Et as t,bt as n,gt as r,n as i,r as a}from"./iframe-BshiK2e9.js";import{_ as o,t as s}from"./src-CmYi1whM.js";import{a as c,r as l,t as u}from"./preview-D-lidrBm.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),s(),u(),i(),d=r(),f=({text:e=`Hello World`})=>(0,d.jsx)(`div`,{className:`rbsb:p-4 rbsb:text-black rbsb:dark:text-white rbsb:bg-gray-100 rbsb:dark:bg-gray-500 rbsb:rounded`,children:e}),p=a.meta({title:`decorators/showDocSource`,tags:[`deprecated`,`version:2.22`,`!snapshot`],decorators:[l({appearance:`warn`,content:(0,d.jsxs)(`p`,{children:[`This decorator is deprecated. Use `,(0,d.jsx)(`code`,{children:`showSource`}),` instead.`]})})],render:()=>(0,d.jsx)(d.Fragment,{})}),m=p.story({parameters:{docs:{source:{code:`() => /* from docs.source.code */ <DemoComponent text="Hello World" />`}}},decorators:[l({content:(0,d.jsxs)(`p`,{children:[`When `,(0,d.jsx)(`code`,{children:`docs.source.code`}),` is provided, the decorator will show it by default.`]})}),c()],render:()=>(0,d.jsx)(f,{text:`Hello World`})}),h=p.story({decorators:[l({content:(0,d.jsx)(`p`,{children:"When no `source` is provided, the decorator will use the original source code of the story."})}),c()],render:()=>(0,d.jsx)(f,{text:`Hello World`})}),g=p.story({name:`With docs.source.language: json`,parameters:o({source:{code:`{ "hello": "world" }`,language:`json`}}),decorators:[l({content:(0,d.jsxs)(`p`,{children:[`Use `,(0,d.jsx)(`code`,{children:`docs.source.language`}),` to specify the language of the source code.`]})}),c(),c({showOriginalSource:!0})]}),_=p.story({name:`With docs.source.language: md`,parameters:o({source:{code:"This is a `markdown` text",language:`md`}}),decorators:[l({content:(0,d.jsxs)(`p`,{children:[`Use `,(0,d.jsx)(`code`,{children:`docs.source.language`}),` to specify the language of the source code.`]})}),c(),c({showOriginalSource:!0})]}),v=p.story({name:`With docs.theme: dark`,parameters:o({source:{code:`<div>Hello, World!</div>`},theme:t.dark}),decorators:[l({content:(0,d.jsxs)(`p`,{children:[`Use `,(0,d.jsx)(`code`,{children:`docs.theme`}),` to specify the theme of the source code.`]})}),c(),c({showOriginalSource:!0})]}),y=p.story({name:`showOriginalSource: true`,tags:[`props`],parameters:{docs:{source:{code:`() => <DemoComponent text="Hello World" />`}}},decorators:[l({content:(0,d.jsxs)(`p`,{children:[`Use `,(0,d.jsx)(`code`,{children:`showOriginalSource: true`}),` to show the source code of the story instead of the one in`,` `,(0,d.jsx)(`code`,{children:`docs.source.code`}),`.`]})}),c({showOriginalSource:!0})]}),b=p.story({name:`className: string`,tags:[`props`],parameters:o({source:{code:`<div>Hello, World!</div>`},description:{story:`Demonstrates using className as a string to add custom styling`}}),decorators:[c({className:`rbsb:bg-blue-500 rbsb:dark:bg-blue-900`})],render:()=>(0,d.jsx)(f,{text:`Custom border and shadow`})}),x=p.story({name:`className: function`,tags:[`props`],parameters:o({source:{code:`<div>Hello, World!</div>`},description:{story:`Demonstrates using className as a function to conditionally apply styles based on state`}}),decorators:[c({className:({defaultClassName:e})=>`${e} rbsb:border-2 rbsb:border-purple-500 rbsb:rounded-lg`})],render:()=>(0,d.jsx)(f,{text:`Function-based styling`})}),S=p.story({name:`className: conditional function`,tags:[`props`],parameters:o({source:{code:`<div>Hello, World!</div>`},description:{story:`Demonstrates using className function to access state and apply conditional styles`}}),decorators:[c({className:({defaultClassName:e,status:t})=>`${e} ${t===`info`?`rbsb:border-2 rbsb:border-blue-500 rbsb:ring-2 rbsb:ring-blue-200 rbsb:dark:ring-blue-800`:`rbsb:border-2 rbsb:rounded-lg`}`})],render:()=>(0,d.jsx)(f,{text:`Conditional styling with function`})}),C=p.story({name:`source: string`,tags:[`props`],decorators:[l({content:(0,d.jsxs)(`p`,{children:[`Pass `,(0,d.jsx)(`code`,{children:`source`}),` as a string to the decorator to override the displayed source code.`]})}),c({source:`() => <DemoComponent text="Hello World" />`})],render:()=>(0,d.jsx)(f,{text:`Hello World`})}),w=p.story({name:`source: function`,tags:[`props`],parameters:o({source:{code:`() => <DemoComponent text="Hello World" />`},description:{story:`Pass source as a function (originalSource) => string to transform the story source before displaying.`}}),decorators:[l({content:(0,d.jsxs)(`p`,{children:[`Pass `,(0,d.jsx)(`code`,{children:`source`}),` as a function to transform the original source. The function receives the story's source and returns the code to display.`]})}),c({source:e=>`// Wrapped by source function\n${e??``}\n// End of transformed source`})],render:()=>(0,d.jsx)(f,{text:`Hello World`})}),T=p.story({name:`placement: 'before'`,tags:[`props`],parameters:o({source:{code:`() => <DemoComponent text="Rendered below the source" />`},description:{story:"Use `placement: 'before'` to show the source code above the rendered story instead of below."}}),decorators:[l({content:(0,d.jsxs)(`p`,{children:[`Use `,(0,d.jsx)(`code`,{children:`placement: 'before'`}),` to display the source code card above the story output.`]})}),c({placement:`before`})],render:()=>(0,d.jsx)(f,{text:`Rendered below the source`})}),E=p.story({name:`two showDocSource (placement: 'before')`,tags:[`unit`,`snapshot`],parameters:o({source:{code:`() => <DemoComponent text="Story content" />`},description:{story:`With two showDocSource(placement: 'before'), cards are rendered in decorator order: first source card, second source card, then the story.`}}),decorators:[c({placement:`before`,source:`// First source block`}),c({placement:`before`,source:`// Second source block`})],render:()=>(0,d.jsx)(f,{text:`Story content`})}),D=p.story({name:`two showDocSource (placement: 'after' / default)`,tags:[`unit`,`snapshot`],parameters:o({source:{code:`() => <DemoComponent text="Story content" />`},description:{story:`With two showDocSource() (placement defaults to 'after'), order is: story first, then first source card, then second source card.`}}),decorators:[c({source:`// First source block`}),c({source:`// Second source block`})],render:()=>(0,d.jsx)(f,{text:`Story content`})}),O=p.story({name:`two withStoryCard + two showDocSource`,tags:[`unit`,`snapshot`],parameters:o({source:{code:`() => <DemoComponent text="Story content" />`},description:{story:`Cards render in decorator order: First card (withStoryCard), source before (showDocSource placement: 'before'), second card (withStoryCard), story, then source after (showDocSource).`}}),decorators:[l({title:`First card`,content:(0,d.jsx)(`p`,{children:`This card should appear first.`})}),c({placement:`before`,source:`// Source shown before the story`}),l({title:`Second card`,content:(0,d.jsx)(`p`,{children:`This card should appear after the first source.`})}),c({source:`// Source shown after the story`})],render:()=>(0,d.jsx)(f,{text:`Story content`})}),k=[`ShowDocsSourceCode`,`ShowStorySource`,`WithLanguageJson`,`WithLanguageMd`,`WithDocsTheme`,`ShowDocsSource`,`WithClassNameString`,`WithClassNameFunction`,`WithClassNameConditional`,`WithSourceString`,`WithSourceFunction`,`PlacementBefore`,`TwoShowDocSourceBefore`,`TwoShowDocSourceAfter`,`TwoWithStoryCardTwoShowDocSource`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource()
	],
	render: () => <DemoComponent text="Hello World" />
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	decorators: [
		withStoryCard({
			content: <p>When no \`source\` is provided, the decorator will use the original source code of the story.</p>
		}),
		showDocSource()
	],
	render: () => <DemoComponent text="Hello World" />
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource(),
		showDocSource({ showOriginalSource: true })
	]
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource(),
		showDocSource({ showOriginalSource: true })
	]
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource(),
		showDocSource({ showOriginalSource: true })
	]
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource({ showOriginalSource: true })
	]
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource({
			className: 'rbsb:bg-blue-500 rbsb:dark:bg-blue-900'
		})
	],
	render: () => <DemoComponent text="Custom border and shadow" />
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource({
			className: ({ defaultClassName }) => {
				return \`\${defaultClassName} rbsb:border-2 rbsb:border-purple-500 rbsb:rounded-lg\`
			}
		})
	],
	render: () => <DemoComponent text="Function-based styling" />
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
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
		showDocSource({
			className: ({ defaultClassName, status }) => {
				// Status will be 'info' by default since showDocSource doesn't set it
				const additionalStyles =
					status === 'info'
						? 'rbsb:border-2 rbsb:border-blue-500 rbsb:ring-2 rbsb:ring-blue-200 rbsb:dark:ring-blue-800'
						: 'rbsb:border-2 rbsb:rounded-lg'
				return \`\${defaultClassName} \${additionalStyles}\`
			}
		})
	],
	render: () => <DemoComponent text="Conditional styling with function" />
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'source: string',
	tags: ['props'],
	decorators: [
		withStoryCard({
			content: (
				<p>
					Pass <code>source</code> as a string to the decorator to override the displayed source code.
				</p>
			)
		}),
		showDocSource({ source: '() => <DemoComponent text="Hello World" />' })
	],
	render: () => <DemoComponent text="Hello World" />
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'source: function',
	tags: ['props'],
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
		showDocSource({
			source: (original) => \`// Wrapped by source function\\n\${original ?? ''}\\n// End of transformed source\`
		})
	],
	render: () => <DemoComponent text="Hello World" />
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
	name: "placement: 'before'",
	tags: ['props'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Rendered below the source" />'
		},
		description: {
			story: "Use \`placement: 'before'\` to show the source code above the rendered story instead of below."
		}
	}),
	decorators: [
		withStoryCard({
			content: (
				<p>
					Use <code>placement: 'before'</code> to display the source code card above the story output.
				</p>
			)
		}),
		showDocSource({ placement: 'before' })
	],
	render: () => <DemoComponent text="Rendered below the source" />
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
	name: "two showDocSource (placement: 'before')",
	tags: ['unit', 'snapshot'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Story content" />'
		},
		description: {
			story:
				"With two showDocSource(placement: 'before'), cards are rendered in decorator order: first source card, second source card, then the story."
		}
	}),
	decorators: [
		showDocSource({ placement: 'before', source: '// First source block' }),
		showDocSource({ placement: 'before', source: '// Second source block' })
	],
	render: () => <DemoComponent text="Story content" />
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
	name: "two showDocSource (placement: 'after' / default)",
	tags: ['unit', 'snapshot'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Story content" />'
		},
		description: {
			story:
				"With two showDocSource() (placement defaults to 'after'), order is: story first, then first source card, then second source card."
		}
	}),
	decorators: [showDocSource({ source: '// First source block' }), showDocSource({ source: '// Second source block' })],
	render: () => <DemoComponent text="Story content" />
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
	name: 'two withStoryCard + two showDocSource',
	tags: ['unit', 'snapshot'],
	parameters: defineDocsParam({
		source: {
			code: '() => <DemoComponent text="Story content" />'
		},
		description: {
			story:
				"Cards render in decorator order: First card (withStoryCard), source before (showDocSource placement: 'before'), second card (withStoryCard), story, then source after (showDocSource)."
		}
	}),
	decorators: [
		withStoryCard({
			title: 'First card',
			content: <p>This card should appear first.</p>
		}),
		showDocSource({
			placement: 'before',
			source: '// Source shown before the story'
		}),
		withStoryCard({
			title: 'Second card',
			content: <p>This card should appear after the first source.</p>
		}),
		showDocSource({ source: '// Source shown after the story' })
	],
	render: () => <DemoComponent text="Story content" />
})`,...O.input.parameters?.docs?.source}}}})))()}A();export{T as PlacementBefore,y as ShowDocsSource,m as ShowDocsSourceCode,h as ShowStorySource,D as TwoShowDocSourceAfter,E as TwoShowDocSourceBefore,O as TwoWithStoryCardTwoShowDocSource,S as WithClassNameConditional,x as WithClassNameFunction,b as WithClassNameString,v as WithDocsTheme,g as WithLanguageJson,_ as WithLanguageMd,w as WithSourceFunction,C as WithSourceString,k as __namedExportsOrder};