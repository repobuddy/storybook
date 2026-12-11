import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as t,en as n,n as r,r as i}from"./iframe-98fqJ_Nx.js";import{n as a,t as o}from"./dedent-PcFMyqnX.js";import{_ as s,t as c}from"./src-BaMMPD73.js";import{c as l,t as u}from"./preview-CCNoI69M.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),a(),c(),u(),r(),n(),{expect:d}=__STORYBOOK_MODULE_TEST__,f=i.meta({title:`components/SourceCodeCard`,tags:[`new`,`version:2.34`,`autodocs`],component:l,parameters:s({description:{component:"`SourceCodeCard` displays source code in a `StoryCard` with the `source` appearance."}}),args:{code:o`
			export function hello(name: string) {
				return \`Hello \${name}\`
			}
		`,language:`ts`}}),p=f.story({args:{"data-testid":`card`},play:async({canvas:e})=>{await d(e.getByTestId(`card`)).toContainElement(await e.findByTestId(`source-content`))}}),m=f.story({tags:[`props`],args:{title:`hello.ts`}}),h=f.story({tags:[`props`],args:{appearance:`info`,title:`Info card with code`}}),g=f.story({tags:[`props`],args:{className:`rbsb:border-dashed rbsb:border-2`}}),_=[`Basic`,`WithTitle`,`InfoAppearance`,`CustomClassName`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
	args: { 'data-testid': 'card' },
	play: async ({ canvas }) => {
		await expect(canvas.getByTestId('card')).toContainElement(await canvas.findByTestId('source-content'))
	}
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	args: { title: 'hello.ts' }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	args: { appearance: 'info', title: 'Info card with code' }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['props'],
	args: { className: 'rbsb:border-dashed rbsb:border-2' }
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{p as Basic,g as CustomClassName,h as InfoAppearance,m as WithTitle,_ as __namedExportsOrder};