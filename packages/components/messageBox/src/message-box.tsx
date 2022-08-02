import { defineComponent, ref, Teleport, toRefs, watch } from 'vue'
import { FixedOverlay } from '../../overlay'
import { useZIndex } from '../../utils/z-index'
import { messageBoxProps } from './message-box-type'

export default defineComponent({
	name: 'MessageBox',
	props: messageBoxProps,
	setup(props, { slots, emit, attrs }) {
		const visible = ref<boolean>(true)
		const { nextZIndex } = useZIndex()
		const zIndex = ref<number>(nextZIndex())
		watch(visible, () => {
			if (visible.value) {
				zIndex.value = nextZIndex()
			}
		})
		return () => (
			<Teleport to="body">
				<FixedOverlay
					closeOnClickOverlay={props.closeOnClickModal}
					v-model={visible.value}
					style={{ 'z-index': zIndex.value }}
				>
					<div class="m-messagebox">
						<div class="m-messagebox__content">
							<div class="m-messagebox__icon"></div>
							<div class="m-messagebox__main">
								<div class="m-messagebox__main-title">{props.title}</div>
								<div class="m-messagebox__main-text">{props.content}</div>
							</div>
						</div>
						<div class="m-messagebox__footer"></div>
					</div>
				</FixedOverlay>
			</Teleport>
		)
	}
})
