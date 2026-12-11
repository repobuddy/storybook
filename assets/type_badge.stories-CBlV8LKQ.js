import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-e0G3cldw.js";import{n as i,t as a}from"./dedent-PcFMyqnX.js";import{r as o,s,t as c}from"./preview-Da3vBDN0.js";var l,u,d,f,p;function m(){return(m=e((()=>{i(),c(),n(),l=t(),u=r.meta({title:`storybook-addon-tag-badges/typeBadge`,tags:[`var`,`!snapshot`,`version:2.15`],render:()=>(0,l.jsx)(l.Fragment,{})}),d=u.story({tags:[`type`],decorators:[o({content:(0,l.jsxs)(`p`,{children:[`Story that showcases or documents TypeScript types. In the sidebar it appears as `,(0,l.jsx)(`code`,{children:`<T>`}),`.`]})}),s({source:a`export const YourStory = {
				tags: ['type'],
				render: () => <YourComponent />
			}`})]}),f=u.story({tags:[`unit`],render:()=>(0,l.jsx)(`div`,{children:`Dummy story to force badge to show in story and not hoisted up`})}),p=[`TypeBadge`,`DummyStory`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['type'],
	decorators: [
		withStoryCard({
			content: (
				<p>
					Story that showcases or documents TypeScript types. In the sidebar it appears as <code>{'<T>'}</code>.
				</p>
			)
		}),
		showSource({
			source: dedent\`export const YourStory = {
				tags: ['type'],
				render: () => <YourComponent />
			}\`
		})
	]
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['unit'],
	render: () => <div>Dummy story to force badge to show in story and not hoisted up</div>
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as DummyStory,d as TypeBadge,p as __namedExportsOrder};