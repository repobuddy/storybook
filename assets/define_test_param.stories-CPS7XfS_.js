import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-98fqJ_Nx.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{_ as o,l as s,t as c}from"./src-BaMMPD73.js";import{s as l,t as u}from"./preview-CCNoI69M.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{i(),c(),u(),n(),d=t(),f=r.meta({title:`Parameters/defineTestParam`,tags:[`func`,`!snapshot`,`new`,`version:1.0`],parameters:{docs:{description:{component:`Helper function to define test parameters for Storybook stories`}}},decorators:[l()],render:()=>(0,d.jsx)(d.Fragment,{})}),p=f.story({parameters:{...s({clearMocks:!0,mockReset:!0,restoreMocks:!0}),...o({source:{code:a`defineTestParam({
					clearMocks: true,
					mockReset: true,
					restoreMocks: true
				})`}})}}),m=f.story({parameters:{...s({clearMocks:!0,mockReset:!0,restoreMocks:!0,dangerouslyIgnoreUnhandledErrors:!0}),...o({source:{code:a`defineTestParam({
					clearMocks: true,
					mockReset: true,
					restoreMocks: true,
					dangerouslyIgnoreUnhandledErrors: true
				})`}})}}),h=f.story({parameters:{...s({clearMocks:!0}),...o({source:{code:a`defineTestParam({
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
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{p as Default,h as MinimalConfig,m as WithDangerouslyIgnoreUnhandledErrors,g as __namedExportsOrder};