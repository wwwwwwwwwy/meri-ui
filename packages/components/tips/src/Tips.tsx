/*
 * @Description:
 * @Author: Devin
 * @Date: 2022-07-31 16:55:24
 * @LastEditTime: 2022-07-31 17:39:58
 * @LastEditors: Devin
 * @Reference:
 */
import { defineComponent,h } from 'vue'
import Popover from '../../popover'
export default defineComponent({
	name: 'Tips',
	props: {
		maxHeight: {
			type: String,
			default: '480px'
		},
		maxWidth: {
			type: String,
			default: '420px'
		}
	},
	setup(props, { attrs, slots }) {
		return () => (
			<Popover
				{...attrs}
				showArrow={false}
				trigger={attrs.trigger ? attrs.trigger : ('hover' as any)}
				class="m-popover__tips"
			>
				{{
					default: () => slots.default?.(),
					content: () => (
						<div class="m-tips" style={{ 'max-height': props.maxHeight, 'max-width': props.maxWidth }}>
							{slots.content?.() || attrs.content}
						</div>
					)
				}}
			</Popover>
		)
	}
})
