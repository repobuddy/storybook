import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as n,gt as r,h as i,v as a}from"./iframe-Jg01KMBi.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/varBadge`}),`
`,c.jsx(t.h1,{id:`var-badge`,children:`Var badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`var`}),` badge for stories that describe values and variables. The badge displays `,c.jsx(t.strong,{children:`var`}),` with a "Variables" tooltip. This badge is hidden in MDX docs.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add the `,c.jsx(t.code,{children:`var`}),` tag to your meta (default export). No need to add it to each story.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export default {
	tags: ['var'],
	// ...
} satisfies Meta

export const YourStory = {
	render: () => <YourComponent />
}
`})}),`
`,c.jsxs(t.p,{children:[`Stories in a file whose meta is tagged with `,c.jsx(t.code,{children:`var`}),` will show the `,c.jsx(t.strong,{children:`var`}),` badge in the sidebar.`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),t(),n()})))()}l();export{s as default};