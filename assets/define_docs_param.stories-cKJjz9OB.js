import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-BshiK2e9.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{_ as o,t as s}from"./src-CmYi1whM.js";import{s as c,t as l}from"./preview-D-lidrBm.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{i(),s(),l(),n(),u=t(),d=r.meta({title:`Parameters/defineDocsParam`,tags:[`autodocs`,`func`,`!snapshot`,`new`,`version:1.0`],parameters:o({description:{component:"`docs.description.component` can be used to describe the component in meta. It has no effect on the stories."}}),decorators:[c()],render:()=>(0,u.jsx)(u.Fragment,{})}),f=d.story({parameters:o({source:{code:a`
			/**
			 * Storybook uses JSDoc to generate documentation for the story.
			 */
			export const JSDoc: Story = {}
			`}})}),p=d.story({parameters:{...o({description:{story:"`docs.description.story` can also be used to describe the story."},source:{code:a`defineDocsParam({
					description: {
						story: '\`docs.description.story\` can also be used to describe the story.'
					}
				})`}})}}),m=d.story({parameters:o({source:{code:a`defineDocsParam({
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