import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as t,en as n,gt as r,n as i,r as a}from"./iframe-BshiK2e9.js";import{n as o,t as s}from"./dedent-PcFMyqnX.js";import{_ as c,t as l,x as u}from"./src-CmYi1whM.js";import{s as d,t as f}from"./preview-D-lidrBm.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),o(),l(),f(),i(),p=r(),n(),{fn:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`Parameters/defineActionsParam`,tags:[`func`,`!snapshot`,`new`,`version:1.0`],decorators:[d()],args:{onClick:m()},render:()=>(0,p.jsx)(p.Fragment,{})}),g=h.story({parameters:{...u({argTypesRegex:`^on[A-Z].*`}),...c({source:{code:s`defineActionsParam({
					argTypesRegex: '^on[A-Z].*'
				})`}})}}),_=h.story({parameters:{...u({disable:!0}),...c({source:{code:s`defineActionsParam({
					disable: true
				})`}})}}),v=h.story({parameters:{...u({handles:[`onClick`,`onMouseOver`,`onSubmit`]}),...c({source:{code:s`defineActionsParam({
					handles: ['onClick', 'onMouseOver', 'onSubmit']
				})`}})}}),y=h.story({parameters:{...u({argTypesRegex:`^on[A-Z].*`,handles:[`customEvent`,`anotherEvent`],disable:!1}),...c({source:{code:s`defineActionsParam({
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
})`,...g.input.parameters?.docs?.source},description:{story:"Basic example showing how to configure actions parameters with `argTypesRegex`\nto automatically match event handler props.",...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,..._.input.parameters?.docs?.source},description:{story:`Example showing how to disable actions for a story`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...y.input.parameters?.docs?.source},description:{story:`Example showing combined configuration options`,...y.input.parameters?.docs?.description}}}})))()}x();export{y as CombinedConfig,_ as DisabledActions,v as ExplicitHandles,g as WithArgTypesRegex,b as __namedExportsOrder};