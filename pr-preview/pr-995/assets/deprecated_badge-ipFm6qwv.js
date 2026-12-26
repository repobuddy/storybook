import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as e,gt as r,h as i,v as a}from"./iframe-DalNCgxo.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/deprecatedBadge`}),`
`,c.jsx(t.h1,{id:`deprecated-badge`,children:`Deprecated badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`deprecated`}),` badge for components or props that should be avoided in new code. The badge displays 🗑️ with a "Deprecated" tooltip.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add the `,c.jsx(t.code,{children:`deprecated`}),` tag to your story.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['deprecated'],
	render: () => <YourComponent />
}
`})})]})}function s(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=r(),t(),e()})))()}l();export{s as default};