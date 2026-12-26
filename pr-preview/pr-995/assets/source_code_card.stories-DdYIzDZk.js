import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as o,en as e,n as i,r}from"./iframe-DalNCgxo.js";import{n as a,t}from"./dedent-D_mAJzbA.js";import{_,t as l}from"./src-uJj6eWOV.js";import{c,t as u}from"./preview-Cqk-57cq.js";var d,f,p,m,h,g,s;function v(){return(v=n((()=>{o(),a(),l(),u(),i(),e(),{expect:d}=__STORYBOOK_MODULE_TEST__,f=r.meta({title:`components/SourceCodeCard`,tags:[`new`,`version:2.34`,`autodocs`],component:c,parameters:_({description:{component:"`SourceCodeCard` displays source code in a `StoryCard` with the `source` appearance."}}),args:{code:t`
			export function hello(name: string) {
				return \`Hello \${name}\`
			}
		`,language:`ts`}}),p=f.story({args:{"data-testid":`card`},play:async({canvas:n})=>{await d(n.getByTestId(`card`)).toContainElement(await n.findByTestId(`source-content`))}}),m=f.story({tags:[`props`],args:{title:`hello.ts`}}),h=f.story({tags:[`props`],args:{appearance:`info`,title:`Info card with code`}}),g=f.story({tags:[`props`],args:{className:`rbsb:border-dashed rbsb:border-2`}}),s=[`Basic`,`WithTitle`,`InfoAppearance`,`CustomClassName`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{p as Basic,g as CustomClassName,h as InfoAppearance,m as WithTitle,s as __namedExportsOrder};