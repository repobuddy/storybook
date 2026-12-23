import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as n,gt as r,h as i,v as a}from"./iframe-DuaxvtQe.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/versionBadge`}),`
`,c.jsx(t.h1,{id:`version-badge`,children:`Version badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`version`}),` badge to indicate when a component, feature, or property becomes available. The tag format is `,c.jsx(t.code,{children:`version:<semver>`}),` (e.g. `,c.jsx(t.code,{children:`version:1.0`}),`, `,c.jsx(t.code,{children:`version:next`}),`).`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add a `,c.jsx(t.code,{children:`version`}),` tag with a semver value to your story.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['version:1.0'],
	render: () => <YourComponent />
}
`})}),`
`,c.jsx(t.p,{children:`The badge displays the version number in the sidebar and docs.`})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),t(),n()})))()}l();export{s as default};