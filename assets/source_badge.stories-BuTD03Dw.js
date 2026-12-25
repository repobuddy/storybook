import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as a,n as e,r}from"./iframe-DalNCgxo.js";import{n as i,t}from"./dedent-D_mAJzbA.js";import{r as o,s,t as c}from"./preview-Cqk-57cq.js";var l,u,d,f,p;function m(){return(m=n((()=>{i(),c(),e(),l=a(),u=r.meta({title:`storybook-addon-tag-badges/sourceBadge`,tags:[`var`,`!snapshot`,`version:2.28`],render:()=>l.jsx(l.Fragment,{})}),d=u.story({tags:[`source`],decorators:[o({content:l.jsxs(`p`,{children:[`Story that shows the source code. In the sidebar it appears as `,l.jsx(`code`,{children:`</>`}),`.`]})}),s({source:t`export const YourStory = {
				tags: ['source'],
				decorators: [showSource()],
				render: () => <YourComponent />
			}`})]}),f=u.story({tags:[`unit`],render:()=>l.jsx(`div`,{children:`Dummy story to force badge to show in story and not hoisted up`})}),p=[`SourceBadge`,`DummyStory`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['source'],
	decorators: [
		withStoryCard({
			content: (
				<p>
					Story that shows the source code. In the sidebar it appears as <code>{'</>'}</code>.
				</p>
			)
		}),
		showSource({
			source: dedent\`export const YourStory = {
				tags: ['source'],
				decorators: [showSource()],
				render: () => <YourComponent />
			}\`
		})
	]
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['unit'],
	render: () => <div>Dummy story to force badge to show in story and not hoisted up</div>
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as DummyStory,d as SourceBadge,p as __namedExportsOrder};