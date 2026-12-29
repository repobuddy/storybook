import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{_,s,t as c}from"./src-uJj6eWOV.js";import{s as l,t as u}from"./preview-Cqk-57cq.js";var d,f,p,m,h,g,o;function v(){return(v=n((()=>{i(),c(),u(),e(),d=a(),f=r.meta({title:`Parameters/defineViewportParam`,tags:[`autodocs`,`!snapshot`,`func`,`new`,`version:1.0`],decorators:[l()],render:()=>d.jsx(d.Fragment,{})}),p=f.story({parameters:{...s({defaultViewport:`mobile1`,viewports:{mobile1:{name:`Mobile`,styles:{width:`320px`,height:`568px`},type:`mobile`},tablet1:{name:`Tablet`,styles:{width:`768px`,height:`1024px`},type:`tablet`}}}),..._({source:{code:t`defineViewportParam({
					defaultViewport: 'mobile1',
					viewports: {
						mobile1: {
							name: 'Mobile',
							styles: { width: '320px', height: '568px' },
							type: 'mobile'
						},
						tablet1: {
							name: 'Tablet',
							styles: { width: '768px', height: '1024px' },
							type: 'tablet'
						}
					}
				})`}})}}),m=f.story({parameters:{...s({defaultOrientation:`landscape`}),..._({source:{code:t`defineViewportParam({
					defaultOrientation: 'landscape'
				})`}})}}),h=f.story({parameters:{...s({disable:!0}),..._({source:{code:t`defineViewportParam({
					disable: true
				})`}})}}),g=f.story({parameters:{...s({defaultViewport:`tablet1`}),..._({source:{code:t`defineViewportParam({
					defaultViewport: 'tablet1'
				})`}})}}),o=[`CustomViewports`,`DefaultOrientation`,`DisabledViewport`,`SpecificViewport`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineViewportParam({
			defaultViewport: 'mobile1',
			viewports: {
				mobile1: {
					name: 'Mobile',
					styles: { width: '320px', height: '568px' },
					type: 'mobile'
				},
				tablet1: {
					name: 'Tablet',
					styles: { width: '768px', height: '1024px' },
					type: 'tablet'
				}
			}
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineViewportParam({
					defaultViewport: 'mobile1',
					viewports: {
						mobile1: {
							name: 'Mobile',
							styles: { width: '320px', height: '568px' },
							type: 'mobile'
						},
						tablet1: {
							name: 'Tablet',
							styles: { width: '768px', height: '1024px' },
							type: 'tablet'
						}
					}
				})\`
			}
		})
	} as Parameters
})`,...p.input.parameters?.docs?.source},description:{story:`Basic example showing how to configure viewport parameters with custom viewports`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineViewportParam({
			defaultOrientation: 'landscape'
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineViewportParam({
					defaultOrientation: 'landscape'
				})\`
			}
		})
	} as Parameters
})`,...m.input.parameters?.docs?.source},description:{story:`Example showing how to set a default viewport orientation`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineViewportParam({
			disable: true
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineViewportParam({
					disable: true
				})\`
			}
		})
	} as Parameters
})`,...h.input.parameters?.docs?.source},description:{story:`Example showing how to disable the viewport addon for a specific story`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineViewportParam({
			defaultViewport: 'tablet1'
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineViewportParam({
					defaultViewport: 'tablet1'
				})\`
			}
		})
	} as Parameters
})`,...g.input.parameters?.docs?.source},description:{story:`Example showing how to set a specific default viewport`,...g.input.parameters?.docs?.description}}}})))()}v();export{p as CustomViewports,m as DefaultOrientation,h as DisabledViewport,g as SpecificViewport,o as __namedExportsOrder};