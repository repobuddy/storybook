import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as n,gt as r,h as i,v as a}from"./iframe-Jg01KMBi.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/typeBadge`}),`
`,c.jsx(t.h1,{id:`type-badge`,children:`Type badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`type`}),` badge for stories that showcase or document TypeScript types. The badge displays `,c.jsx(t.code,{children:`<T>`}),` with a "TypeScript Types" tooltip. This badge is hidden in MDX docs.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add the `,c.jsx(t.code,{children:`type`}),` tag to your story.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['type'],
	render: () => <YourComponent />
}
`})}),`
`,c.jsxs(t.p,{children:[`Stories tagged with `,c.jsx(t.code,{children:`type`}),` will show the `,c.jsx(t.code,{children:`<T>`}),` badge in the sidebar.`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),t(),n()})))()}l();export{s as default};