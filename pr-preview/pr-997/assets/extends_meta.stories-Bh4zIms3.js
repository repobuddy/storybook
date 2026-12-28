import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{n as o,t as u}from"./test-type-D1PtE9yW.js";import{_ as c,t as l}from"./src-uJj6eWOV.js";import{s,t as d}from"./preview-Cqk-57cq.js";var f,p,m,h;function g(){return(g=n((()=>{i(),u(),l(),d(),e(),f=a(),p=r.meta({title:`types/ExtendMeta`,tags:[`type`,`!snapshot`,`version:2.4`],decorators:[s()],render:()=>f.jsx(f.Fragment,{})}),m=p.story({parameters:c({source:{code:t`
				// types.ts
				import type { ExtendMeta } from '@repobuddy/storybook'
				import type { Args, Meta as M } from '@storybook/your-framework'

				// create a generic Meta type for your project
				export type Meta<TCmpOrArgs = Args> = ExtendMeta<
					M<TCmpOrArgs>,
					{ tag: 'new' | 'beta' | 'deprecated' }
				>

				// component.stories.tsx
				import type { Meta } from './types'

				const meta: Meta<typeof Component> = {
					tags: ['new'], // <--- gets auto-completion there
					// ...
				}

				export default meta
				`}}),async play(){o.equal(!0),o.equal(!0)}}),h=[`ExtendsTagLiterals`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineDocsParam({
		source: {
			code: dedent\`
				// types.ts
				import type { ExtendMeta } from '@repobuddy/storybook'
				import type { Args, Meta as M } from '@storybook/your-framework'

				// create a generic Meta type for your project
				export type Meta<TCmpOrArgs = Args> = ExtendMeta<
					M<TCmpOrArgs>,
					{ tag: 'new' | 'beta' | 'deprecated' }
				>

				// component.stories.tsx
				import type { Meta } from './types'

				const meta: Meta<typeof Component> = {
					tags: ['new'], // <--- gets auto-completion there
					// ...
				}

				export default meta
				\`
		}
	}),
	async play() {
		type MyMeta<TCmpOrArgs = Args> = ExtendsMeta<Meta<TCmpOrArgs>, { tag: 'custom' }>
		const meta: MyMeta<typeof Component> = {
			title: '',
			tags: ['custom']
		}
		testType.equal<ExtractStringLiterals<NonNullable<(typeof meta)['tags']>[0]>, TagNames | 'custom'>(true)

		type YourMeta<TCmpOrArgs = Args> = ExtendsMeta<MyMeta<TCmpOrArgs>, { tag: 'one-more' }>
		testType.equal<ExtractStringLiterals<NonNullable<YourMeta['tags']>[0]>, TagNames | 'custom' | 'one-more'>(true)
	}
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{m as ExtendsTagLiterals,h as __namedExportsOrder};