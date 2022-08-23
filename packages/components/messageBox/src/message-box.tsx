import { defineComponent, ref, Teleport, toRefs, watch } from 'vue'
import { FixedOverlay } from '../../overlay'
import { useZIndex } from '../../utils/z-index'
import { messageBoxProps } from './message-box-type'

export default defineComponent({
	name: 'MessageBox',
	emits: ['update:modelValue'],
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
					<div class={['m-message-box']}>12312312312</div>
				</FixedOverlay>
			</Teleport>
		)
	}
})
