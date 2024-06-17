import { defineComponent, ref, h, Fragment } from 'vue'
import { barProps } from './bar-types'
import { BAROFFSET } from './utils'
import Thumb from './thumb'
export default defineComponent({
	props: barProps,
	setup(props, { expose }) {
		const moveX = ref(0)
		const moveY = ref(0)
		const handleScroll = (box: HTMLDivElement) => {
			if (box) {
				const offsetHeight = box.offsetHeight - BAROFFSET
				const offsetWidth = box.offsetWidth - BAROFFSET
				moveY.value = ((box.scrollTop * 100) / offsetHeight) * props.ratioY
				moveX.value = ((box.scrollLeft * 100) / offsetWidth) * props.ratioX
			}
		}
		expose({ handleScroll })
		return () => (
			<>
				<m-popover content="按住【shift】滚动滚轮，可横向滚动鼠标所在区域" showArrow={false} theme="darkTransparent">
					<Thumb
						move={moveX.value}
						ratio={props.ratioX}
						size={props.width}
						always={props.always}
						barBackgroundColor={props.barBackgroundColor}
						barSize={props.barSize}
						barHoverString={props.barHoverString}
						thumbColor={props.thumbColor}
						thumbHoverColor={props.thumbHoverColor}
					></Thumb>
				</m-popover>
				<Thumb
					move={moveY.value}
					ratio={props.ratioY}
					size={props.height}
					always={props.always}
					vertical
					barBackgroundColor={props.barBackgroundColor}
					barSize={props.barSize}
					barHoverString={props.barHoverString}
					thumbColor={props.thumbColor}
					thumbHoverColor={props.thumbHoverColor}
				></Thumb>
			</>
		)
	}
})
