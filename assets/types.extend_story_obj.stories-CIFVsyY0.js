import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-CvdKrXt6.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{_ as o,t as s}from"./src--Zdhj4JO.js";import{s as c,t as l}from"./preview-_yPVxL-L.js";var u,d,f,p;function m(){return(m=e((()=>{i(),s(),l(),n(),u=t(),d=r.meta({title:`types/ExtendStoryObj`,tags:[`type`,`!snapshot`,`version:1.1`],decorators:[c()],render:()=>(0,u.jsx)(u.Fragment,{})}),f=d.story({parameters:{...o({source:{code:a`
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