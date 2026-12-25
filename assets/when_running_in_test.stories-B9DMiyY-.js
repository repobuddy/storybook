import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as l,en as e,gt as c,n as d,r}from"./iframe-DalNCgxo.js";import{a,i,o,t}from"./src-uJj6eWOV.js";import{n as u}from"./is-running-in-test-BN_oX-5B.js";import{s,t as f}from"./preview-Cqk-57cq.js";var p,m,h,g,_,v,y;function b(){return(b=n((()=>{l(),t(),d(),f(),o(),p=c(),e(),{expect:m}=__STORYBOOK_MODULE_TEST__,h=r.meta({title:`testing/whenRunningInTest`,tags:[`new`,`version:1.0`],beforeEach:()=>{a.isRunningInTest=()=>!0},decorators:[s()],render:()=>p.jsx(p.Fragment,{}),afterEach:()=>{a.isRunningInTest=u}}),g=h.story({decorators:[i(n=>p.jsxs(`div`,{children:[p.jsx(`div`,{children:`Decorator will be attached when running in test`}),p.jsx(n,{})]}))]}),_=h.story({loaders:[()=>({state:{counter:0}})],decorators:[i((n,{loaded:{state:l}})=>{l.counter=1})],render:()=>p.jsx(`div`,{children:`When passing in a handler (which returns nothing), the story will be rendered`}),play:async n=>{let{canvas:l,loaded:{state:e}}=n;await m(e.counter).toBe(1),await m(l.getByText(/When passing in a handler/)).toBeInTheDocument()}}),v=h.story({tags:[`unit`],beforeEach:()=>{a.isRunningInTest=()=>!1},decorators:[i(()=>{throw Error(`should not run`)})],render:()=>p.jsx(p.Fragment,{children:`should not run decorator when not in test`})}),y=[`BasicUsage`,`AcceptHandler`,`SkipDecorator`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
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