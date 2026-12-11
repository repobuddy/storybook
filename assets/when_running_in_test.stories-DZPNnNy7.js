import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as t,en as n,gt as r,n as i,r as a}from"./iframe-CvdKrXt6.js";import{a as o,i as s,o as c,t as l}from"./src--Zdhj4JO.js";import{n as u}from"./is-running-in-test-CBWCgaKr.js";import{s as d,t as f}from"./preview-_yPVxL-L.js";var p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),l(),i(),f(),c(),p=r(),n(),{expect:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`testing/whenRunningInTest`,tags:[`new`,`version:1.0`],beforeEach:()=>{o.isRunningInTest=()=>!0},decorators:[d()],render:()=>(0,p.jsx)(p.Fragment,{}),afterEach:()=>{o.isRunningInTest=u}}),g=h.story({decorators:[s(e=>(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`div`,{children:`Decorator will be attached when running in test`}),(0,p.jsx)(e,{})]}))]}),_=h.story({loaders:[()=>({state:{counter:0}})],decorators:[s((e,{loaded:{state:t}})=>{t.counter=1})],render:()=>(0,p.jsx)(`div`,{children:`When passing in a handler (which returns nothing), the story will be rendered`}),play:async e=>{let{canvas:t,loaded:{state:n}}=e;await m(n.counter).toBe(1),await m(t.getByText(/When passing in a handler/)).toBeInTheDocument()}}),v=h.story({tags:[`unit`],beforeEach:()=>{o.isRunningInTest=()=>!1},decorators:[s(()=>{throw Error(`should not run`)})],render:()=>(0,p.jsx)(p.Fragment,{children:`should not run decorator when not in test`})}),y=[`BasicUsage`,`AcceptHandler`,`SkipDecorator`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
	decorators: [
		whenRunningInTest((Story) => (
			<div>
				<div>Decorator will be attached when running in test</div>
				<Story />
			</div>
		))
	]
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
	loaders: [() => ({ state: { counter: 0 } })],
	decorators: [
		whenRunningInTest((_, { loaded: { state } }) => {
			state.counter = 1
		})
	],
	render: () => <div>When passing in a handler (which returns nothing), the story will be rendered</div>,
	play: async (ctx) => {
		const {
			canvas,
			loaded: { state }
		} = ctx
		await expect(state.counter).toBe(1)
		await expect(canvas.getByText(/When passing in a handler/)).toBeInTheDocument()
	}
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['unit'],
	beforeEach: () => {
		ctx.isRunningInTest = () => false
	},
	decorators: [
		whenRunningInTest(() => {
			throw new Error('should not run')
		})
	],
	render: () => <>should not run decorator when not in test</>
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{_ as AcceptHandler,g as BasicUsage,v as SkipDecorator,y as __namedExportsOrder};