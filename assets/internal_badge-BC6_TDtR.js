import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as e,gt as r,h as i,v as a}from"./iframe-DalNCgxo.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/internalBadge`}),`
`,c.jsx(t.h1,{id:`internal-badge`,children:`Internal badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`internal`}),` badge to hide stories from the sidebar during production build. The badge displays 🔒 with an "Internal" tooltip. Internal stories are excluded from the sidebar by default in filter selection.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add the `,c.jsx(t.code,{children:`internal`}),` tag to your story. Configure your `,c.jsx(t.code,{children:`.storybook/main.ts`}),` so that stories with the `,c.jsx(t.code,{children:`internal`}),` tag are excluded from the sidebar in production:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['internal'],
	render: () => <YourComponent />
}
`})}),`
`,c.jsxs(t.p,{children:[`In `,c.jsx(t.code,{children:`.storybook/main.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`export default {
	tags: {
		internal: {
			excludeFromSidebar: process.env.NODE_ENV === 'production'
		}
	}
}
`})}),`
`,c.jsx(t.p,{children:`Build with:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`NODE_ENV=production storybook build
`})})]})}function s(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=r(),t(),e()})))()}l();export{s as default};