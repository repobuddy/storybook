import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as e,gt as r,h as i,v as a}from"./iframe-DalNCgxo.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/removeBadge`}),`
`,c.jsx(t.h1,{id:`remove-badge`,children:`Remove badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`remove`}),` badge (☠️) to indicate that a feature, component, or behavior will be removed in a future version.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Next release:`}),` `,c.jsx(t.code,{children:`remove`}),` or `,c.jsx(t.code,{children:`remove:next`}),` (same meaning)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Specific version:`}),` `,c.jsx(t.code,{children:`remove:<version>`}),` with the major version number (e.g. `,c.jsx(t.code,{children:`remove:2`}),` for version 2.0.0)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`For removal in the next release, use `,c.jsx(t.code,{children:`remove`}),` or `,c.jsx(t.code,{children:`remove:next`}),` (equivalent):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['remove'],
	render: () => <YourComponent />
}
`})}),`
`,c.jsx(t.p,{children:`Or:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['remove:next'],
	render: () => <YourComponent />
}
`})}),`
`,c.jsx(t.p,{children:`For removal in a specific version, use a version number:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['remove:2'],
	render: () => <YourComponent />
}
`})}),`
`,c.jsx(t.p,{children:`The badge displays the version in the sidebar and docs (e.g. "☠️ v2" or "☠️" for next).`})]})}function s(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=r(),t(),e()})))()}l();export{s as default};