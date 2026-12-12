import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-DnpsqpdP.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{_ as o,s,t as c}from"./src-BIAZgFln.js";import{s as l,t as u}from"./preview-C2SzjVst.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{i(),c(),u(),n(),d=t(),f=r.meta({title:`Parameters/defineViewportParam`,tags:[`autodocs`,`!snapshot`,`func`,`new`,`version:1.0`],decorators:[l()],render:()=>(0,d.jsx)(d.Fragment,{})}),p=f.story({parameters:{...s({defaultViewport:`mobile1`,viewports:{mobile1:{name:`Mobile`,styles:{width:`320px`,height:`568px`},type:`mobile`},tablet1:{name:`Tablet`,styles:{width:`768px`,height:`1024px`},type:`tablet`}}}),...o({source:{code:a`defineViewportParam({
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
				})`}})}}),m=f.story({parameters:{...s({defaultOrientation:`landscape`}),...o({source:{code:a`defineViewportParam({
					defaultOrientation: 'landscape'
				})`}})}}),h=f.story({parameters:{...s({disable:!0}),...o({source:{code:a`defineViewportParam({
					disable: true
				})`}})}}),g=f.story({parameters:{...s({defaultViewport:`tablet1`}),...o({source:{code:a`defineViewportParam({
					defaultViewport: 'tablet1'
				})`}})}}),_=[`CustomViewports`,`DefaultOrientation`,`DisabledViewport`,`SpecificViewport`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source},description:{story:`Example showing how to set a specific default viewport`,...g.input.parameters?.docs?.description}}}})))()}v();export{p as CustomViewports,m as DefaultOrientation,h as DisabledViewport,g as SpecificViewport,_ as __namedExportsOrder};