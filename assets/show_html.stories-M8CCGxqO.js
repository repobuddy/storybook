import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-e0G3cldw.js";import{_ as i,t as a}from"./src-JjpEUBqK.js";import{_ as o,r as s,t as c}from"./preview-Da3vBDN0.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{a(),c(),n(),l=t(),u=r.meta({title:`components/ShowHtml`,tags:[`new`,`version:1.0`,`autodocs`],component:o,parameters:i({description:{component:"`ShowHtml` is a component that displays the HTML of a subject.<br/>It uses `htmlfy` internally.<br/>You can pass additional config to customize the output."}}),argTypes:{config:{control:{type:`object`}}}}),d=u.story({parameters:i({description:{story:'The `selector` prop is default to `[data-testid="subject"]`.'}}),decorators:[s()],render:()=>(0,l.jsxs)(`div`,{className:`rbsb:flex rbsb:flex-col rbsb:gap-4`,children:[(0,l.jsx)(`div`,{"data-testid":`subject`,children:(0,l.jsx)(`button`,{type:`button`,className:`rbsb:bg-sky-700 rbsb:text-white rbsb:rounded rbsb:p-2`,children:`This is a button`})}),(0,l.jsx)(o,{})]})}),f=u.story({render:()=>(0,l.jsx)(o,{selector:`not-exist`})}),p=u.story({tags:[`props`],render:()=>(0,l.jsx)(o,{className:`rbsb:bg-sky-700 rbsb:text-white rbsb:rounded rbsb:p-2`})}),m=u.story({tags:[`props`],render:()=>(0,l.jsx)(o,{style:{backgroundColor:`darkred`,color:`white`}})}),h=[`DefaultSubject`,`NoSubjectFound`,`CustomizeWithClassName`,`CustomizeWithStyle`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
	parameters: defineDocsParam({
		description: {
			story: 'The \`selector\` prop is default to \`[data-testid="subject"]\`.'
		}
	}),
	decorators: [withStoryCard()],
	render: () => (
		<div className="rbsb:flex rbsb:flex-col rbsb:gap-4">
			<div data-testid="subject">
				<button type="button" className="rbsb:bg-sky-700 rbsb:text-white rbsb:rounded rbsb:p-2">
					This is a button
				</button>
			</div>
			<ShowHtml />
		</div>
	)
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	render: () => <ShowHtml selector="not-exist" />
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	render: () => <ShowHtml className="rbsb:bg-sky-700 rbsb:text-white rbsb:rounded rbsb:p-2" />
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	render: () => <ShowHtml style={{ backgroundColor: 'darkred', color: 'white' }} />
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{p as CustomizeWithClassName,m as CustomizeWithStyle,d as DefaultSubject,f as NoSubjectFound,h as __namedExportsOrder};