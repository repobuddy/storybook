import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{p,t as c}from"./src-uJj6eWOV.js";import{s,t as l}from"./preview-Cqk-57cq.js";var u,d,f,o,m,h,g,_,v,y;function b(){return(b=n((()=>{i(),c(),l(),e(),u=a(),d=r.meta({title:`parameters/defineParameters`,tags:[`autodocs`,`!snapshot`,`func`,`new`,`version:1.0`],decorators:[s()],parameters:p({docs:{description:{component:"`defineParameters` is used to define parameters for a story or component.\nNote that it does not work in `preview.ts`, which requires the parameters to be inlined.\nIn that case, use the `satisfies StorybookBuiltInParams` instead."}}}),render:()=>u.jsx(u.Fragment,{})}),f=d.story({parameters:p({layout:`centered`,docs:{source:{code:t`defineParameters({
				layout: 'centered'
			})`}}})}),o=d.story({parameters:p({backgrounds:{default:`light`},docs:{source:{code:t`defineParameters({
				backgrounds: {
					default: 'light'
				}
			})`}}})}),m=d.story({parameters:p({docs:{description:{story:`This is a story`},source:{code:t`defineParameters({
				docs: {
					description: {
						story: 'This is a story'
					}
				}
			})`}}})}),h=d.story({parameters:p({viewport:{defaultViewport:`tablet1`},docs:{source:{code:t`defineParameters({
				viewport: {
					defaultViewport: 'tablet1'
				}
			})`}}})}),g=d.story({parameters:p({something:{blah:`beer`},docs:{source:{code:t`defineParameters({
				something: {
					blah: 'beer'
				}
			})`}}}),render:()=>u.jsx(`div`,{children:`You can use this to configure parameters that are not defined in the type`})}),_=d.story({parameters:p({actions:{argTypesRegex:`^on[A-Z].*`}},{docs:{source:{code:t`defineParameters<ActionsParam>({
				actions: {
					argTypesRegex: '^on[A-Z].*'
				}
			})`}}})}),v=d.story({parameters:p({layout:`centered`},{docs:{description:{story:`This is a story`},source:{code:t`defineParameters(
					{ layout: 'centered' },
					{ docs: { description: { story: 'This is a story' } } }
				)`}}})}),y=[`WithLayout`,`WithBackgroundsParam`,`WithDocsParam`,`WithViewportParam`,`WithOtherParams`,`WithActionsParam`,`ComposingParameters`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineParameters({
		layout: 'centered',
		docs: {
			source: {
				code: dedent\`defineParameters({
				layout: 'centered'
			})\`
			}
		}
	}) as Parameters
})`,...f.input.parameters?.docs?.source}}},o.input.parameters={...o.input.parameters,docs:{...o.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineParameters({
		backgrounds: {
			default: 'light'
		},
		docs: {
			source: {
				code: dedent\`defineParameters({
				backgrounds: {
					default: 'light'
				}
			})\`
			}
		}
	}) as Parameters
})`,...o.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineParameters({
		docs: {
			description: {
				story: 'This is a story'
			},
			source: {
				code: dedent\`defineParameters({
				docs: {
					description: {
						story: 'This is a story'
					}
				}
			})\`
			}
		}
	}) as Parameters
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineParameters({
		viewport: {
			defaultViewport: 'tablet1'
		},
		docs: {
			source: {
				code: dedent\`defineParameters({
				viewport: {
					defaultViewport: 'tablet1'
				}
			})\`
			}
		}
	}) as Parameters
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineParameters({
		something: {
			blah: 'beer'
		},
		docs: {
			source: {
				code: dedent\`defineParameters({
				something: {
					blah: 'beer'
				}
			})\`
			}
		}
	}) as Parameters,
	render: () => <div>You can use this to configure parameters that are not defined in the type</div>
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineParameters<ActionsParam>(
		{
			actions: {
				argTypesRegex: '^on[A-Z].*'
			}
		},
		{
			docs: {
				source: {
					code: dedent\`defineParameters<ActionsParam>({
				actions: {
					argTypesRegex: '^on[A-Z].*'
				}
			})\`
				}
			}
		}
	) as Parameters
})`,..._.input.parameters?.docs?.source},description:{story:"Example showing how to use `defineParameters` to configure actions parameters",..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineParameters(
		{
			layout: 'centered'
		},
		{
			docs: {
				description: { story: 'This is a story' },
				source: {
					code: dedent\`defineParameters(
					{ layout: 'centered' },
					{ docs: { description: { story: 'This is a story' } } }
				)\`
				}
			}
		}
	) as Parameters
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{v as ComposingParameters,_ as WithActionsParam,o as WithBackgroundsParam,m as WithDocsParam,f as WithLayout,g as WithOtherParams,h as WithViewportParam,y as __namedExportsOrder};