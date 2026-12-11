import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as t,Et as n,bt as r,en as i,gt as a,n as o,r as s}from"./iframe-CvdKrXt6.js";import{n as c,t as l}from"./dedent-PcFMyqnX.js";import{_ as u,t as d}from"./src--Zdhj4JO.js";import{h as f,t as p}from"./preview-_yPVxL-L.js";var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),c(),r(),d(),p(),o(),m=a(),i(),{expect:h}=__STORYBOOK_MODULE_TEST__,g=s.meta({title:`components/SourceCode`,tags:[`new`,`version:2.34`,`autodocs`],component:f,parameters:u({description:{component:"`SourceCode` displays source code with the Storybook syntax highlighter.<br/>It follows the current dark mode unless a `theme` is provided."}}),args:{code:l`
			export function hello(name: string) {
				return \`Hello \${name}\`
			}
		`,language:`ts`}}),_=g.story({play:async({canvas:e})=>{await h(await e.findByTestId(`source-content`)).toBeInTheDocument()}}),v=g.story({tags:[`props`],args:{code:JSON.stringify({name:`repobuddy`,tags:[`storybook`]},null,2),language:`json`}}),y=g.story({tags:[`props`],args:{theme:n.dark},decorators:[e=>(0,m.jsx)(`div`,{style:{backgroundColor:n.dark.appContentBg},children:(0,m.jsx)(e,{})})]}),b=g.story({tags:[`props`],args:{"data-testid":`my-code`},play:async({canvas:e})=>{await h(await e.findByTestId(`my-code`)).toBeInTheDocument()}}),x=[`Basic`,`Json`,`DarkTheme`,`CustomTestId`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
	play: async ({ canvas }) => {
		await expect(await canvas.findByTestId('source-content')).toBeInTheDocument()
	}
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	args: {
		code: JSON.stringify({ name: 'repobuddy', tags: ['storybook'] }, null, 2),
		language: 'json'
	}
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	args: { theme: themes.dark },
	decorators: [
		(Story) => (
			<div style={{ backgroundColor: themes.dark.appContentBg }}>
				<Story />
			</div>
		)
	]
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	args: { 'data-testid': 'my-code' },
	play: async ({ canvas }) => {
		await expect(await canvas.findByTestId('my-code')).toBeInTheDocument()
	}
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{_ as Basic,b as CustomTestId,y as DarkTheme,v as Json,x as __namedExportsOrder};