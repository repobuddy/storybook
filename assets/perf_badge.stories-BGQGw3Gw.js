import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,n,r}from"./iframe-DuaxvtQe.js";import{n as i,t as a}from"./dedent-B7x-WVOF.js";import{r as o,s,t as c}from"./preview-yw42Za7O.js";var l,u,d,f;function p(){return(p=e((()=>{i(),c(),n(),l=t(),u=r.meta({title:`storybook-addon-tag-badges/perfBadge`,tags:[`var`,`!snapshot`,`version:2.22`],render:()=>l.jsx(l.Fragment,{})}),d=u.story({tags:[`perf`],decorators:[o({content:l.jsx(l.Fragment,{children:l.jsxs(`p`,{children:[`Story that demonstrates or tests performance. In the sidebar it appears as `,l.jsx(`code`,{children:`⚡`}),`.`]})})}),s({placement:`before`,source:a`export const YourStory = {
				tags: ['perf'],
				render: () => <YourComponent />
			}`}),o({content:l.jsxs(l.Fragment,{children:[l.jsx(`p`,{children:`To skip perf stories in Vitest:`}),l.jsxs(`ol`,{children:[l.jsxs(`li`,{children:[`Tag the story with `,l.jsx(`code`,{children:`perf`}),` (e.g. `,l.jsx(`code`,{children:`tags: ['perf']`}),`).`]}),l.jsxs(`li`,{children:[`In your Vitest browser config, pass `,l.jsx(`code`,{children:`tags: { exclude: ['perf'] }`}),` to`,` `,l.jsx(`code`,{children:`storybookTest()`}),` so those stories are not run and are not counted in results.`]})]})]})}),s({placement:`before`,source:a`
			// vitest.config.ts
			import { join } from 'node:path'
			import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
			import { defineConfig } from 'vitest/config'

			export default defineConfig({
				plugins: [
					storybookTest({
						configDir: join(import.meta.dirname, '.storybook'),
						tags: { exclude: ['perf'] }
					})
				]
			})`})]}),f=[`PerfBadge`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
	tags: ['perf'],
	decorators: [
		withStoryCard({
			content: (
				<>
					<p>
						Story that demonstrates or tests performance. In the sidebar it appears as <code>⚡</code>.
					</p>
				</>
			)
		}),
		showSource({
			placement: 'before',
			source: dedent\`export const YourStory = {
				tags: ['perf'],
				render: () => <YourComponent />
			}\`
		}),
		withStoryCard({
			content: (
				<>
					<p>To skip perf stories in Vitest:</p>
					<ol>
						<li>
							Tag the story with <code>perf</code> (e.g. <code>tags: ['perf']</code>).
						</li>
						<li>
							In your Vitest browser config, pass <code>{"tags: { exclude: ['perf'] }"}</code> to{' '}
							<code>storybookTest()</code> so those stories are not run and are not counted in results.
						</li>
					</ol>
				</>
			)
		}),
		showSource({
			placement: 'before',
			source: dedent\`
			// vitest.config.ts
			import { join } from 'node:path'
			import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
			import { defineConfig } from 'vitest/config'

			export default defineConfig({
				plugins: [
					storybookTest({
						configDir: join(import.meta.dirname, '.storybook'),
						tags: { exclude: ['perf'] }
					})
				]
			})\`
		})
	]
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as PerfBadge,f as __namedExportsOrder};