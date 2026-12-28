import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as e,gt as r,h as i,v as a}from"./iframe-DalNCgxo.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`storybook-addon-tag-badges/knownIssueBadge`}),`
`,c.jsx(t.h1,{id:`known-issue-badge`,children:`Known issue badge`}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.strong,{children:`known-issue`}),` badge to mark a story that documents a known, accepted issue and is therefore expected to fail its tests, such as an a11y story that demonstrates a color contrast problem that has not been fixed yet. The badge displays 🩹 with a "Known Issue" tooltip.`]}),`
`,c.jsxs(t.p,{children:[`Use `,c.jsx(t.code,{children:`bug`}),` (🐛) instead when the story reproduces a defect that is meant to be fixed, and `,c.jsx(t.code,{children:`known-issue`}),` when the failure is acknowledged and left in place as documentation.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Add the `,c.jsx(t.code,{children:`known-issue`}),` tag to your story.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`export const YourStory = {
	tags: ['known-issue'],
	render: () => <YourComponent />
}
`})})]})}function s(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=r(),t(),e()})))()}l();export{s as default};