import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{_ as o,t as c}from"./src-uJj6eWOV.js";import{s,t as l}from"./preview-Cqk-57cq.js";var u,d,f,p;function m(){return(m=n((()=>{i(),c(),l(),e(),u=a(),d=r.meta({title:`types/ExtendStoryObj`,tags:[`type`,`!snapshot`,`version:1.1`],decorators:[s()],render:()=>u.jsx(u.Fragment,{})}),f=d.story({parameters:{...o({source:{code:t`
				// types.ts
				import type { ExtendStoryObj } from '@repobuddy/storybook'
				import type { StoryObj as S } from '@storybook/your-framework'

				// create a generic StoryObj type for your project
				export type StoryObj<TMetaOrCmpOrArgs = Args> = ExtendStoryObj<
					TMetaOrCmpOrArgs,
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
				`}})}}),p=[`TypicalUsage`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineDocsParam({
			source: {
				code: dedent\`
				// types.ts
				import type { ExtendStoryObj } from '@repobuddy/storybook'
				import type { StoryObj as S } from '@storybook/your-framework'

				// create a generic StoryObj type for your project
				export type StoryObj<TMetaOrCmpOrArgs = Args> = ExtendStoryObj<
					TMetaOrCmpOrArgs,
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
		})
	}
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as TypicalUsage,p as __namedExportsOrder};