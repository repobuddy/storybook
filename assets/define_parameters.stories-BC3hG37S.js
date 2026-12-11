import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-e0G3cldw.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{p as o,t as s}from"./src-JjpEUBqK.js";import{s as c,t as l}from"./preview-Da3vBDN0.js";var u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),s(),l(),n(),u=t(),d=r.meta({title:`parameters/defineParameters`,tags:[`autodocs`,`!snapshot`,`func`,`new`,`version:1.0`],decorators:[c()],parameters:o({docs:{description:{component:"`defineParameters` is used to define parameters for a story or component.\nNote that it does not work in `preview.ts`, which requires the parameters to be inlined.\nIn that case, use the `satisfies StorybookBuiltInParams` instead."}}}),render:()=>(0,u.jsx)(u.Fragment,{})}),f=d.story({parameters:o({layout:`centered`,docs:{source:{code:a`defineParameters({
				layout: 'centered'
			})`}}})}),p=d.story({parameters:o({backgrounds:{default:`light`},docs:{source:{code:a`defineParameters({
				backgrounds: {
					default: 'light'
				}
			})`}}})}),m=d.story({parameters:o({docs:{description:{story:`This is a story`},source:{code:a`defineParameters({
				docs: {
					description: {
						story: 'This is a story'
					}
				}
			})`}}})}),h=d.story({parameters:o({viewport:{defaultViewport:`tablet1`},docs:{source:{code:a`defineParameters({
				viewport: {
					defaultViewport: 'tablet1'
				}
			})`}}})}),g=d.story({parameters:o({something:{blah:`beer`},docs:{source:{code:a`defineParameters({
				something: {
					blah: 'beer'
				}
			})`}}}),render:()=>(0,u.jsx)(`div`,{children:`You can use this to configure parameters that are not defined in the type`})}),_=d.story({parameters:o({actions:{argTypesRegex:`^on[A-Z].*`}},{docs:{source:{code:a`defineParameters<ActionsParam>({
				actions: {
					argTypesRegex: '^on[A-Z].*'
				}
			})`}}})}),v=d.story({parameters:o({layout:`centered`},{docs:{description:{story:`This is a story`},source:{code:a`defineParameters(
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
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{v as ComposingParameters,_ as WithActionsParam,p as WithBackgroundsParam,m as WithDocsParam,f as WithLayout,g as WithOtherParams,h as WithViewportParam,y as __namedExportsOrder};