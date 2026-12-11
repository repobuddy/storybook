import { isRunningInTest } from '@repobuddy/vitest'
import { expect } from 'storybook/test'
import { whenRunningInTest } from '#repobuddy/storybook'
import preview from '../../../.storybook/preview'
import { showSource } from '../../preview/index.ts'
import { ctx } from './when_running_in_text.ctx.js'

const meta = preview.meta({
	title: 'testing/whenRunningInTest',
	tags: ['new', 'version:1.0'],
	beforeEach: () => {
		ctx.isRunningInTest = () => true
	},
	decorators: [showSource()],
	render: () => <></>,
	afterEach: () => {
		ctx.isRunningInTest = isRunningInTest
	}
})

export const BasicUsage = meta.story({
	decorators: [
		whenRunningInTest((Story) => (
			<div>
				<div>Decorator will be attached when running in test</div>
				<Story />
			</div>
		))
	]
})

export const AcceptHandler = meta.story({
	loaders: [() => ({ state: { counter: 0 } })],
	decorators: [
		whenRunningInTest((_, { loaded: { state } }) => {
			state.counter = 1
		})
	],
	render: () => <div>When passing in a handler (which returns nothing), the story will be rendered</div>,
	play: async (ctx) => {
		const {
			canvas,
			loaded: { state }
		} = ctx
		await expect(state.counter).toBe(1)
		await expect(canvas.getByText(/When passing in a handler/)).toBeInTheDocument()
	}
})

export const SkipDecorator = meta.story({
	tags: ['unit'],
	beforeEach: () => {
		ctx.isRunningInTest = () => false
	},
	decorators: [
		whenRunningInTest(() => {
			throw new Error('should not run')
		})
	],
	render: () => <>should not run decorator when not in test</>
})
