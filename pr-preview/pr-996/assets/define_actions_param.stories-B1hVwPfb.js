import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as d,en as e,gt as a,n as i,r}from"./iframe-DalNCgxo.js";import{n as o,t}from"./dedent-D_mAJzbA.js";import{_,t as l,x}from"./src-uJj6eWOV.js";import{s,t as f}from"./preview-Cqk-57cq.js";var p,m,h,g,c,v,y,b;function u(){return(u=n((()=>{d(),o(),l(),f(),i(),p=a(),e(),{fn:m}=__STORYBOOK_MODULE_TEST__,h=r.meta({title:`Parameters/defineActionsParam`,tags:[`func`,`!snapshot`,`new`,`version:1.0`],decorators:[s()],args:{onClick:m()},render:()=>p.jsx(p.Fragment,{})}),g=h.story({parameters:{...x({argTypesRegex:`^on[A-Z].*`}),..._({source:{code:t`defineActionsParam({
					argTypesRegex: '^on[A-Z].*'
				})`}})}}),c=h.story({parameters:{...x({disable:!0}),..._({source:{code:t`defineActionsParam({
					disable: true
				})`}})}}),v=h.story({parameters:{...x({handles:[`onClick`,`onMouseOver`,`onSubmit`]}),..._({source:{code:t`defineActionsParam({
					handles: ['onClick', 'onMouseOver', 'onSubmit']
				})`}})}}),y=h.story({parameters:{...x({argTypesRegex:`^on[A-Z].*`,handles:[`customEvent`,`anotherEvent`],disable:!1}),..._({source:{code:t`defineActionsParam({
				argTypesRegex: '^on[A-Z].*',
				handles: ['customEvent', 'anotherEvent'],
				disable: false
			})`}})}}),b=[`WithArgTypesRegex`,`DisabledActions`,`ExplicitHandles`,`CombinedConfig`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineActionsParam({
			argTypesRegex: '^on[A-Z].*'
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineActionsParam({
					argTypesRegex: '^on[A-Z].*'
				})\`
			}
		})
	}
})`,...g.input.parameters?.docs?.source},description:{story:"Basic example showing how to configure actions parameters with `argTypesRegex`\nto automatically match event handler props.",...g.input.parameters?.docs?.description}}},c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineActionsParam({
			disable: true
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineActionsParam({
					disable: true
				})\`
			}
		})
	}
})`,...c.input.parameters?.docs?.source},description:{story:`Example showing how to disable actions for a story`,...c.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineActionsParam({
			handles: ['onClick', 'onMouseOver', 'onSubmit']
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineActionsParam({
					handles: ['onClick', 'onMouseOver', 'onSubmit']
				})\`
			}
		})
	}
})`,...v.input.parameters?.docs?.source},description:{story:`Example showing how to explicitly specify action handlers`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineActionsParam({
			argTypesRegex: '^on[A-Z].*',
			handles: ['customEvent', 'anotherEvent'],
			disable: false
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineActionsParam({
				argTypesRegex: '^on[A-Z].*',
				handles: ['customEvent', 'anotherEvent'],
				disable: false
			})\`
			}
		})
	}
})`,...y.input.parameters?.docs?.source},description:{story:`Example showing combined configuration options`,...y.input.parameters?.docs?.description}}}})))()}u();export{y as CombinedConfig,c as DisabledActions,v as ExplicitHandles,g as WithArgTypesRegex,b as __namedExportsOrder};