import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-98fqJ_Nx.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{_ as o,p as s,t as c}from"./src-BaMMPD73.js";import{s as l,t as u}from"./preview-CCNoI69M.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{i(),c(),u(),n(),d=t(),f=r.meta({title:`parameters/StorySortParam`,tags:[`type`,`!snapshot`,`version:1.0`,`autodocs`],decorators:[l()],parameters:s({docs:{description:{component:"`StorySortParam` is used to define how stories should be sorted in the navigation sidebar. It is used in `preview.ts`."}}}),render:()=>(0,d.jsx)(d.Fragment,{})}),p=f.story({parameters:{options:{options:{storySort:{method:`alphabetical`}}},...o({source:{code:a`{
					options: {
						storySort: { method: "alphabetical" }
					} satisfies StorySortParam
				}`}})}}),m=f.story({parameters:{options:{options:{storySort:{method:`custom`,order:[`Introduction`,`Components`,`*`,`Examples`]}}},...o({source:{code:a`{
					options: {
						storySort: { method: "custom", order: ["Introduction", "Components", "*", "Examples"] }
					} satisfies StorySortParam
				}`}})}}),h=f.story({parameters:{options:{options:{storySort:{method:`alphabetical-by-kind`,locales:`en`}}},...o({source:{code:a`{
					options: {
						storySort: { method: "alphabetical-by-kind", locales: "en" }
					} satisfies StorySortParam
				}`}})}}),g=f.story({parameters:{options:{storySort:(e,t)=>e.title.includes(`Introduction`)?-1:t.title.includes(`Introduction`)?1:e.title.localeCompare(t.title)},...o({source:{code:a`{
					options: {
						storySort: (a, b) => {
							// Custom sorting logic example
							if (a.title.includes('Introduction')) return -1
							if (b.title.includes('Introduction')) return 1
							return a.title.localeCompare(b.title)
						}
					} satisfies StorySortParam
				}`}})}}),_=[`AlphabeticalSort`,`CustomSort`,`AlphabeticalByKindSort`,`CustomSortFunction`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{h as AlphabeticalByKindSort,p as AlphabeticalSort,m as CustomSort,g as CustomSortFunction,_ as __namedExportsOrder};