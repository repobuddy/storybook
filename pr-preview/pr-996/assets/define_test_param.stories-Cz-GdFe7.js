import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{_,l,t as c}from"./src-uJj6eWOV.js";import{s,t as u}from"./preview-Cqk-57cq.js";var d,f,p,m,h,g;function o(){return(o=n((()=>{i(),c(),u(),e(),d=a(),f=r.meta({title:`Parameters/defineTestParam`,tags:[`func`,`!snapshot`,`new`,`version:1.0`],parameters:{docs:{description:{component:`Helper function to define test parameters for Storybook stories`}}},decorators:[s()],render:()=>d.jsx(d.Fragment,{})}),p=f.story({parameters:{...l({clearMocks:!0,mockReset:!0,restoreMocks:!0}),..._({source:{code:t`defineTestParam({
					clearMocks: true,
					mockReset: true,
					restoreMocks: true
				})`}})}}),m=f.story({parameters:{...l({clearMocks:!0,mockReset:!0,restoreMocks:!0,dangerouslyIgnoreUnhandledErrors:!0}),..._({source:{code:t`defineTestParam({
					clearMocks: true,
					mockReset: true,
					restoreMocks: true,
					dangerouslyIgnoreUnhandledErrors: true
				})`}})}}),h=f.story({parameters:{...l({clearMocks:!0}),..._({source:{code:t`defineTestParam({
					clearMocks: true
				})`}})}}),g=[`Default`,`WithDangerouslyIgnoreUnhandledErrors`,`MinimalConfig`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineTestParam({
			clearMocks: true,
			mockReset: true,
			restoreMocks: true
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineTestParam({
					clearMocks: true,
					mockReset: true,
					restoreMocks: true
				})\`
			}
		})
	}
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineTestParam({
			clearMocks: true,
			mockReset: true,
			restoreMocks: true,
			dangerouslyIgnoreUnhandledErrors: true
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineTestParam({
					clearMocks: true,
					mockReset: true,
					restoreMocks: true,
					dangerouslyIgnoreUnhandledErrors: true
				})\`
			}
		})
	}
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineTestParam({
			clearMocks: true
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineTestParam({
					clearMocks: true
				})\`
			}
		})
	}
})`,...h.input.parameters?.docs?.source}}}})))()}o();export{p as Default,h as MinimalConfig,m as WithDangerouslyIgnoreUnhandledErrors,g as __namedExportsOrder};