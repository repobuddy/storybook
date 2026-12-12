import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-BshiK2e9.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{_ as o,d as s,t as c}from"./src-CmYi1whM.js";import{r as l,s as u,t as d}from"./preview-D-lidrBm.js";var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{i(),c(),d(),n(),f=t(),p=r.meta({title:`parameters/defineStoryCard`,tags:[`func`,`new`,`version:2.9`],decorators:[u()],render:()=>(0,f.jsx)(`p`,{children:`This is the story content`})}),m=p.story({parameters:{...s({title:`Important Notice`,status:`info`,content:(0,f.jsx)(`p`,{children:`This is a custom message displayed in the card.`})}),...o({source:{code:a`defineStoryCard({
					title: 'Important Notice',
					status: 'info',
					content: <p>This is a custom message displayed in the card.</p>
				})`}})},decorators:[l()]}),h=p.story({parameters:{...o({description:{story:`This description will be automatically shown in the card.`}}),...s({title:`Story Information`,status:`info`}),...o({source:{code:a`defineStoryCard({
					title: 'Story Information',
					status: 'info'
				})`}})},decorators:[l()]}),g=p.story({parameters:{...s({title:`Error Card`,status:`error`,content:(0,f.jsx)(`p`,{children:`This card displays an error status with red background styling.`})}),...o({source:{code:a`defineStoryCard({
					title: 'Error Card',
					status: 'error',
					content: <p>This card displays an error status with red background styling.</p>
				})`}})},decorators:[l()]}),_=p.story({parameters:{...s({title:`Warning Card`,status:`warn`,content:(0,f.jsx)(`p`,{children:`This card displays a warning status with yellow background styling.`})}),...o({source:{code:a`defineStoryCard({
					title: 'Warning Card',
					status: 'warn',
					content: <p>This card displays a warning status with yellow background styling.</p>
				})`}})},decorators:[l()]}),v=p.story({parameters:{...s({title:`Info Card`,status:`info`,content:(0,f.jsx)(`p`,{children:`This card displays an info status with blue background styling. This is the default status.`})}),...o({source:{code:a`defineStoryCard({
					title: 'Info Card',
					status: 'info',
					content: <p>This card displays an info status with blue background styling. This is the default status.</p>
				})`}})},decorators:[l()]}),y=p.story({parameters:{...s({title:`Custom Styled Card`,status:`info`,content:(0,f.jsx)(`p`,{children:`This card has custom border styling applied via className.`}),className:`rbsb:border-2 rbsb:border-blue-500 rbsb:shadow-lg`}),...o({source:{code:a`defineStoryCard({
					title: 'Custom Styled Card',
					status: 'info',
					content: <p>This card has custom border styling applied via className.</p>,
					className: 'rbsb:border-2 rbsb:border-blue-500 rbsb:shadow-lg'
				})`}})},decorators:[l()]}),b=p.story({parameters:{...s({title:`Function-Based Styling`,status:`info`,content:(0,f.jsx)(`p`,{children:`This card uses a function to compute className based on the card state.`}),className:({status:e,defaultClassName:t})=>`${t} rbsb:border-2 ${e===`info`?`rbsb:border-green-500`:e===`warn`?`rbsb:border-yellow-500`:`rbsb:border-red-500`} rbsb:shadow-lg`}),...o({source:{code:a`defineStoryCard({
					title: 'Function-Based Styling',
					status: 'info',
					content: <p>This card uses a function to compute className based on the card state.</p>,
					className: ({ status, defaultClassName }) => {
						const borderColor = status === 'info' ? 'rbsb:border-green-500' : ...
						return \`\${defaultClassName} rbsb:border-2 \${borderColor} rbsb:shadow-lg\`
					}
				})`}})},decorators:[l()]}),x=p.story({parameters:{...s({title:`Parameter Title`,status:`info`,content:(0,f.jsx)(`p`,{children:`This content will be overridden by the decorator.`})}),...o({source:{code:a`// Parameters define default values
				defineStoryCard({
					title: 'Parameter Title',
					status: 'info',
					content: <p>This content will be overridden by the decorator.</p>
				})

				// Decorator props override parameters
				withStoryCard({
					title: 'Decorator Title',
					status: 'warn',
					content: <p>This content comes from the decorator.</p>
				})`}})},decorators:[l({title:`Decorator Title`,status:`warn`,content:(0,f.jsx)(`p`,{children:`This content comes from the decorator and overrides the parameter values.`})})]}),S=[`WithTitleAndContent`,`WithStoryDescription`,`WithErrorStatus`,`WithWarnStatus`,`WithInfoStatus`,`WithCustomClassName`,`WithClassNameFunction`,`DecoratorPropsOverride`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineStoryCardParam({
			title: 'Important Notice',
			status: 'info',
			content: <p>This is a custom message displayed in the card.</p>
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineStoryCard({
					title: 'Important Notice',
					status: 'info',
					content: <p>This is a custom message displayed in the card.</p>
				})\`
			}
		})
	},
	decorators: [withStoryCard()]
})`,...m.input.parameters?.docs?.source},description:{story:`Basic example showing how to configure story card parameters with title and content.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineDocsParam({
			description: {
				story: 'This description will be automatically shown in the card.'
			}
		}),
		...defineStoryCardParam({
			title: 'Story Information',
			status: 'info'
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineStoryCard({
					title: 'Story Information',
					status: 'info'
				})\`
			}
		})
	},
	decorators: [withStoryCard()]
})`,...h.input.parameters?.docs?.source},description:{story:`Example showing how to use story card with automatic content from story description.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineStoryCardParam({
			title: 'Error Card',
			status: 'error',
			content: <p>This card displays an error status with red background styling.</p>
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineStoryCard({
					title: 'Error Card',
					status: 'error',
					content: <p>This card displays an error status with red background styling.</p>
				})\`
			}
		})
	},
	decorators: [withStoryCard()]
})`,...g.input.parameters?.docs?.source},description:{story:`Example showing error status card.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineStoryCardParam({
			title: 'Warning Card',
			status: 'warn',
			content: <p>This card displays a warning status with yellow background styling.</p>
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineStoryCard({
					title: 'Warning Card',
					status: 'warn',
					content: <p>This card displays a warning status with yellow background styling.</p>
				})\`
			}
		})
	},
	decorators: [withStoryCard()]
})`,..._.input.parameters?.docs?.source},description:{story:`Example showing warn status card.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineStoryCardParam({
			title: 'Info Card',
			status: 'info',
			content: <p>This card displays an info status with blue background styling. This is the default status.</p>
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineStoryCard({
					title: 'Info Card',
					status: 'info',
					content: <p>This card displays an info status with blue background styling. This is the default status.</p>
				})\`
			}
		})
	},
	decorators: [withStoryCard()]
})`,...v.input.parameters?.docs?.source},description:{story:`Example showing info status card (default).`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineStoryCardParam({
			title: 'Custom Styled Card',
			status: 'info',
			content: <p>This card has custom border styling applied via className.</p>,
			className: 'rbsb:border-2 rbsb:border-blue-500 rbsb:shadow-lg'
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineStoryCard({
					title: 'Custom Styled Card',
					status: 'info',
					content: <p>This card has custom border styling applied via className.</p>,
					className: 'rbsb:border-2 rbsb:border-blue-500 rbsb:shadow-lg'
				})\`
			}
		})
	},
	decorators: [withStoryCard()]
})`,...y.input.parameters?.docs?.source},description:{story:`Example showing custom className string.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineStoryCardParam({
			title: 'Function-Based Styling',
			status: 'info',
			content: <p>This card uses a function to compute className based on the card state.</p>,
			className: ({ status, defaultClassName }) => {
				const borderColor =
					status === 'info'
						? 'rbsb:border-green-500'
						: status === 'warn'
							? 'rbsb:border-yellow-500'
							: 'rbsb:border-red-500'
				return \`\${defaultClassName} rbsb:border-2 \${borderColor} rbsb:shadow-lg\`
			}
		}),
		...defineDocsParam({
			source: {
				code: dedent\`defineStoryCard({
					title: 'Function-Based Styling',
					status: 'info',
					content: <p>This card uses a function to compute className based on the card state.</p>,
					className: ({ status, defaultClassName }) => {
						const borderColor = status === 'info' ? 'rbsb:border-green-500' : ...
						return \\\`\\\${defaultClassName} rbsb:border-2 \\\${borderColor} rbsb:shadow-lg\\\`
					}
				})\`
			}
		})
	},
	decorators: [withStoryCard()]
})`,...b.input.parameters?.docs?.source},description:{story:`Example showing className function.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: {
		...defineStoryCardParam({
			title: 'Parameter Title',
			status: 'info',
			content: <p>This content will be overridden by the decorator.</p>
		}),
		...defineDocsParam({
			source: {
				code: dedent\`// Parameters define default values
				defineStoryCard({
					title: 'Parameter Title',
					status: 'info',
					content: <p>This content will be overridden by the decorator.</p>
				})

				// Decorator props override parameters
				withStoryCard({
					title: 'Decorator Title',
					status: 'warn',
					content: <p>This content comes from the decorator.</p>
				})\`
			}
		})
	},
	decorators: [
		withStoryCard({
			title: 'Decorator Title',
			status: 'warn',
			content: <p>This content comes from the decorator and overrides the parameter values.</p>
		})
	]
})`,...x.input.parameters?.docs?.source},description:{story:`Example showing that decorator props override parameter values.`,...x.input.parameters?.docs?.description}}}})))()}C();export{x as DecoratorPropsOverride,b as WithClassNameFunction,y as WithCustomClassName,g as WithErrorStatus,v as WithInfoStatus,h as WithStoryDescription,m as WithTitleAndContent,_ as WithWarnStatus,S as __namedExportsOrder};