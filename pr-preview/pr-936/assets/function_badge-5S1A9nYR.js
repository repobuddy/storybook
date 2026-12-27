import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as e,gt as r,h as i,v as a}from"./iframe-DalNCgxo.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/functionBadge`}),`
`,c.jsx(t.h1,{id:`function-badge`,children:`Function badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`func`}),` badge for stories that showcase or document functions. The badge displays `,c.jsx(t.strong,{children:`ƒ(x)`}),` with a "Function" tooltip. This badge is hidden in MDX docs.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add the `,c.jsx(t.code,{children:`func`}),` tag to your meta (default export). No need to add it to each story.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export default {
	tags: ['func'],
	// ...
} satisfies Meta

export const YourStory = {
	render: () => <YourComponent />
}
`})}),`
`,c.jsxs(t.p,{children:[`Stories in a file whose meta is tagged with `,c.jsx(t.code,{children:`func`}),` will show the `,c.jsx(t.strong,{children:`ƒ(x)`}),` badge in the sidebar.`]})]})}function s(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=r(),t(),e()})))()}l();export{s as default};