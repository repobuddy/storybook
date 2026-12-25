import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as e,gt as r,h as i,v as a}from"./iframe-DalNCgxo.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/sourceBadge`}),`
`,c.jsx(t.h1,{id:`source-badge`,children:`Source badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`source`}),` badge to indicate stories that show source code in the docs. The badge displays `,c.jsx(t.code,{children:`</>`}),` with a "Source Code" tooltip.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add the `,c.jsx(t.code,{children:`source`}),` tag to your story and use the `,c.jsx(t.code,{children:`showSource()`}),` decorator so the story's source is visible in the docs.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import { showSource } from '#repobuddy/storybook/preview'

export const YourStory = {
	tags: ['source'],
	decorators: [showSource()],
	render: () => <YourComponent />
}
`})}),`
`,c.jsxs(t.p,{children:[`Stories tagged with `,c.jsx(t.code,{children:`source`}),` will show the `,c.jsx(t.code,{children:`</>`}),` badge in the sidebar and docs.`]})]})}function s(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=r(),t(),e()})))()}l();export{s as default};