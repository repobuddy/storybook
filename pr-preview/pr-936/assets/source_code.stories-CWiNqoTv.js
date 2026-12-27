import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as l,Et as e,bt as s,en as i,gt as a,n as o,r}from"./iframe-DalNCgxo.js";import{n as c,t}from"./dedent-D_mAJzbA.js";import{_,t as d}from"./src-uJj6eWOV.js";import{h,t as p}from"./preview-Cqk-57cq.js";var m,f,g,u,v,y,b,x;function S(){return(S=n((()=>{l(),c(),s(),d(),p(),o(),m=a(),i(),{expect:f}=__STORYBOOK_MODULE_TEST__,g=r.meta({title:`components/SourceCode`,tags:[`new`,`version:2.34`,`autodocs`],component:h,parameters:_({description:{component:"`SourceCode` displays source code with the Storybook syntax highlighter.<br/>It follows the current dark mode unless a `theme` is provided."}}),args:{code:t`
			export function hello(name: string) {
				return \`Hello \${name}\`
			}
		`,language:`ts`}}),u=g.story({play:async({canvas:n})=>{await f(await n.findByTestId(`source-content`)).toBeInTheDocument()}}),v=g.story({tags:[`props`],args:{code:JSON.stringify({name:`repobuddy`,tags:[`storybook`]},null,2),language:`json`}}),y=g.story({tags:[`props`],args:{theme:e.dark},decorators:[n=>m.jsx(`div`,{style:{backgroundColor:e.dark.appContentBg},children:m.jsx(n,{})})]}),b=g.story({tags:[`props`],args:{"data-testid":`my-code`},play:async({canvas:n})=>{await f(await n.findByTestId(`my-code`)).toBeInTheDocument()}}),x=[`Basic`,`Json`,`DarkTheme`,`CustomTestId`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
	play: async ({ canvas }) => {
		await expect(await canvas.findByTestId('source-content')).toBeInTheDocument()
	}
})`,...u.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{u as Basic,b as CustomTestId,y as DarkTheme,v as Json,x as __namedExportsOrder};