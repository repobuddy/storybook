import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,g as e,gt as r,h as i,v as a}from"./iframe-DalNCgxo.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(t.h1,{id:`createdarkmodedocscontainer`,children:c.jsx(t.code,{children:`createDarkModeDocsContainer`})}),`
`,c.jsx(i,{title:`storybook-dark-mode/createDarkModeDocsContainer`}),`
`,c.jsxs(t.p,{children:[`Creates a `,c.jsx(t.code,{children:`DocsContainer`}),` for `,c.jsx(t.code,{children:`storybook`}),` that works with `,c.jsx(t.code,{children:`@storybook-community/storybook-dark-mode`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`It can be called with no arguments to use the default themes from `,c.jsx(t.code,{children:`storybook/theming`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`// .storybook/preview.tsx
import { createDarkModeDocsContainer } from '@repobuddy/storybook/storybook-dark-mode'

export const preview: Preview = {
	parameters: {
		docs: {
			container: createDarkModeDocsContainer()
		}
	}
}
`})}),`
`,c.jsx(t.p,{children:`It can also be called with a custom themes.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`container: createDarkModeDocsContainer({
	light: customThemes.light,
	dark: customThemes.dark
})
`})})]})}function s(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=r(),t(),e()})))()}l();export{s as default};