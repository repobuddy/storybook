import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{_,p,t as c}from"./src-uJj6eWOV.js";import{s,t as u}from"./preview-Cqk-57cq.js";var d,f,l,m,h,g,o;function v(){return(v=n((()=>{i(),c(),u(),e(),d=a(),f=r.meta({title:`parameters/StorySortParam`,tags:[`type`,`!snapshot`,`version:1.0`,`autodocs`],decorators:[s()],parameters:p({docs:{description:{component:"`StorySortParam` is used to define how stories should be sorted in the navigation sidebar. It is used in `preview.ts`."}}}),render:()=>d.jsx(d.Fragment,{})}),l=f.story({parameters:{options:{options:{storySort:{method:`alphabetical`}}},..._({source:{code:t`{
					options: {
						storySort: { method: "alphabetical" }
					} satisfies StorySortParam
				}`}})}}),m=f.story({parameters:{options:{options:{storySort:{method:`custom`,order:[`Introduction`,`Components`,`*`,`Examples`]}}},..._({source:{code:t`{
					options: {
						storySort: { method: "custom", order: ["Introduction", "Components", "*", "Examples"] }
					} satisfies StorySortParam
				}`}})}}),h=f.story({parameters:{options:{options:{storySort:{method:`alphabetical-by-kind`,locales:`en`}}},..._({source:{code:t`{
					options: {
						storySort: { method: "alphabetical-by-kind", locales: "en" }
					} satisfies StorySortParam
				}`}})}}),g=f.story({parameters:{options:{storySort:(n,a)=>n.title.includes(`Introduction`)?-1:a.title.includes(`Introduction`)?1:n.title.localeCompare(a.title)},..._({source:{code:t`{
					options: {
						storySort: (a, b) => {
							// Custom sorting logic example
							if (a.title.includes('Introduction')) return -1
							if (b.title.includes('Introduction')) return 1
							return a.title.localeCompare(b.title)
						}
					} satisfies StorySortParam
				}`}})}}),o=[`AlphabeticalSort`,`CustomSort`,`AlphabeticalByKindSort`,`CustomSortFunction`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		options: {
			options: {
				storySort: { method: 'alphabetical' }
			} satisfies StorySortParam
		},
		...defineDocsParam({
			source: {
				code: dedent\`{
					options: {
						storySort: { method: "alphabetical" }
					} satisfies StorySortParam
				}\`
			}
		})
	} as Parameters
})`,...l.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		options: {
			options: {
				storySort: {
					method: 'custom',
					order: ['Introduction', 'Components', '*', 'Examples']
				}
			} satisfies StorySortParam
		},
		...defineDocsParam({
			source: {
				code: dedent\`{
					options: {
						storySort: { method: "custom", order: ["Introduction", "Components", "*", "Examples"] }
					} satisfies StorySortParam
				}\`
			}
		})
	} as Parameters
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		options: {
			options: {
				storySort: { method: 'alphabetical-by-kind', locales: 'en' }
			} satisfies StorySortParam
		},
		...defineDocsParam({
			source: {
				code: dedent\`{
					options: {
						storySort: { method: "alphabetical-by-kind", locales: "en" }
					} satisfies StorySortParam
				}\`
			}
		})
	} as Parameters
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		options: {
			storySort: (a, b) => {
				// Custom sorting logic example
				if (a.title.includes('Introduction')) return -1
				if (b.title.includes('Introduction')) return 1
				return a.title.localeCompare(b.title)
			}
		} satisfies StorySortParam,
		...defineDocsParam({
			source: {
				code: dedent\`{
					options: {
						storySort: (a, b) => {
							// Custom sorting logic example
							if (a.title.includes('Introduction')) return -1
							if (b.title.includes('Introduction')) return 1
							return a.title.localeCompare(b.title)
						}
					} satisfies StorySortParam
				}\`
			}
		})
	} as Parameters
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{h as AlphabeticalByKindSort,l as AlphabeticalSort,m as CustomSort,g as CustomSortFunction,o as __namedExportsOrder};