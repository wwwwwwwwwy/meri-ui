import { RendererElement, Transition, defineComponent, h } from 'vue'

const MCollapseTransition = defineComponent({
	name: 'MCollapseTransition',
	setup(_, { slots }) {
		const reset = (el: RendererElement) => {
			el.style.maxHeight = ''
			el.style.overflow = el.dataset.oldOverflow
			el.style.paddingTop = el.dataset.oldPaddingTop
			el.style.paddingBottom = el.dataset.oldPaddingBottom
		}
		const on = {
			onBeforeEnter(el: RendererElement) {
				if (!el.dataset) el.dataset = {}

				el.dataset.oldPaddingTop = el.style.paddingTop
				el.dataset.oldPaddingBottom = el.style.paddingBottom
				if (el.style.height) el.dataset.elExistsHeight = el.style.height

				el.style.maxHeight = 0
				el.style.paddingTop = 0
				el.style.paddingBottom = 0
			},

			onEnter(el: RendererElement) {

				requestAnimationFrame(() => {
					el.dataset.oldOverflow = el.style.overflow
					if (el.dataset.elExistsHeight) {
						el.style.maxHeight = el.dataset.elExistsHeight
					} else if (el.scrollHeight !== 0) {
						el.style.maxHeight = `${el.scrollHeight}px`
					} else {
						el.style.maxHeight = 0
					}

					el.style.paddingTop = el.dataset.oldPaddingTop
					el.style.paddingBottom = el.dataset.oldPaddingBottom
					el.style.overflow = 'hidden'
				})
			},

			onAfterEnter(el: RendererElement) {
				el.style.maxHeight = ''
				el.style.overflow = el.dataset.oldOverflow
			},

			onEnterCancelled(el: RendererElement) {
				reset(el)
			},

			onBeforeLeave(el: RendererElement) {
				if (!el.dataset) el.dataset = {}
				el.dataset.oldPaddingTop = el.style.paddingTop
				el.dataset.oldPaddingBottom = el.style.paddingBottom
				el.dataset.oldOverflow = el.style.overflow

				el.style.maxHeight = `${el.scrollHeight}px`
				el.style.overflow = 'hidden'
			},

			onLeave(el: RendererElement) {
				if (el.scrollHeight !== 0) {
					el.style.maxHeight = 0
					el.style.paddingTop = 0
					el.style.paddingBottom = 0
				}
			},

			onAfterLeave(el: RendererElement) {
				reset(el)
			},

			onLeaveCancelled(el: RendererElement) {
				reset(el)
			},
		}
		return () => (
			<Transition
				onAfterEnter={on.onAfterEnter}
				onAfterLeave={on.onAfterLeave}
				onBeforeEnter={on.onBeforeEnter}
				onBeforeLeave={on.onBeforeLeave}
				onEnter={on.onEnter}
				onEnterCancelled={on.onEnterCancelled}
				onLeave={on.onLeave}
				onLeaveCancelled={on.onLeaveCancelled}
				name="m-collapse-transition"
			>

				{slots.default?.()}
			</Transition>
		)
	}
})

export default MCollapseTransition
