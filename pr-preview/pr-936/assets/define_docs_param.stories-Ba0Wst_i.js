import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{_ as o,t as c}from"./src-uJj6eWOV.js";import{s,t as l}from"./preview-Cqk-57cq.js";var u,d,f,p,m,h;function g(){return(g=n((()=>{i(),c(),l(),e(),u=a(),d=r.meta({title:`Parameters/defineDocsParam`,tags:[`autodocs`,`func`,`!snapshot`,`new`,`version:1.0`],parameters:o({description:{component:"`docs.description.component` can be used to describe the component in meta. It has no effect on the stories."}}),decorators:[s()],render:()=>u.jsx(u.Fragment,{})}),f=d.story({parameters:o({source:{code:t`
			/**
			 * Storybook uses JSDoc to generate documentation for the story.
			 */
			export const JSDoc: Story = {}
			`}})}),p=d.story({parameters:{...o({description:{story:"`docs.description.story` can also be used to describe the story."},source:{code:t`defineDocsParam({
					description: {
						story: '\`docs.description.story\` can also be used to describe the story.'
					}
				})`}})}}),m=d.story({parameters:o({source:{code:t`defineDocsParam({
				source: {
					code: 'Source code'
				}
			})`}})}),h=[`JSDoc`,`WithStoryDescription`,`SourceCode`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineDocsParam({
		source: {
			code: dedent\`
			/**
			 * Storybook uses JSDoc to generate documentation for the story.
			 */
			export const JSDoc: Story = {}
			\`
		}
	})
})`,...f.input.parameters?.docs?.source},description:{story:`Storybook uses JSDoc to generate documentation for the story.`,...f.input.parameters?.docs?.description}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineDocsParam({
			description: {
				story: '\`docs.description.story\` can also be used to describe the story.'
			},
			source: {
				code: dedent\`defineDocsParam({
					description: {
						story: '\\\`docs.description.story\\\` can also be used to describe the story.'
					}
				})\`
			}
		})
	}
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineDocsParam({
		source: {
			code: dedent\`defineDocsParam({
				source: {
					code: 'Source code'
				}
			})\`
		}
	})
})`,...m.input.parameters?.docs?.source},description:{story:"`docs.source.code` can be used to define the source code of the story.",...m.input.parameters?.docs?.description}}}})))()}g();export{f as JSDoc,m as SourceCode,p as WithStoryDescription,h as __namedExportsOrder};