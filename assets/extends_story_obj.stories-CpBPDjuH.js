import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-98fqJ_Nx.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{n as o,t as s}from"./test-type--3lbd66g.js";import{_ as c,t as l}from"./src-BaMMPD73.js";import{s as u,t as d}from"./preview-CCNoI69M.js";var f,p,m,h;function g(){return(g=e((()=>{i(),s(),l(),d(),n(),f=t(),p=r.meta({title:`types/ExtendStoryObj`,tags:[`type`,`!snapshot`,`version:2.4`],decorators:[u()],render:()=>(0,f.jsx)(f.Fragment,{})}),m=p.story({parameters:c({source:{code:a`
				// types.ts
				import type { ExtendsStoryObj } from '@repobuddy/storybook'
				import type { Args, StoryObj as S } from '@storybook/your-framework'

				// create a generic StoryObj type for your project
				export type StoryObj<TMetaOrCmpOrArgs = Args> = ExtendsStoryObj<
					S<TMetaOrCmpOrArgs>,
					{ tag: 'new' | 'beta' | 'deprecated' }
				>

				// component.stories.tsx
				import type { StoryObj } from './types'

				type Story = StoryObj<typeof Component>

				const MyStory: Story = {
					tags: ['new'], // <--- gets auto-completion there
					// ...
				}
				`}}),async play(){o.equal(!0),o.equal(!0)}}),h=[`ExtendsTagLiterals`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineDocsParam({
		source: {
			code: dedent\`
				// types.ts
				import type { ExtendsStoryObj } from '@repobuddy/storybook'
				import type { Args, StoryObj as S } from '@storybook/your-framework'

				// create a generic StoryObj type for your project
				export type StoryObj<TMetaOrCmpOrArgs = Args> = ExtendsStoryObj<
					S<TMetaOrCmpOrArgs>,
					{ tag: 'new' | 'beta' | 'deprecated' }
				>

				// component.stories.tsx
				import type { StoryObj } from './types'

				type Story = StoryObj<typeof Component>

				const MyStory: Story = {
					tags: ['new'], // <--- gets auto-completion there
					// ...
				}
				\`
		}
	}),
	async play() {
		type MyStoryObj<TCmpOrArgs = Args> = ExtendsStoryObj<StoryObj<TCmpOrArgs>, { tag: 'new' | 'beta' | 'deprecated' }>
		const story: MyStoryObj<typeof Component> = {
			tags: ['new', 'beta', 'deprecated']
		}
		testType.equal<ExtractStringLiterals<NonNullable<(typeof story)['tags']>[0]>, 'new' | 'beta' | 'deprecated'>(true)

		type YourStoryObj<TCmpOrArgs = Args> = ExtendsStoryObj<MyStoryObj<TCmpOrArgs>, { tag: 'one-more' }>
		testType.equal<
			ExtractStringLiterals<NonNullable<YourStoryObj['tags']>[0]>,
			'new' | 'beta' | 'deprecated' | 'one-more'
		>(true)
	}
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{m as ExtendsTagLiterals,h as __namedExportsOrder};