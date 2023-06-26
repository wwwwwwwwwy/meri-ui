import { defineComponent, ref, h, Fragment } from 'vue'
import { barProps } from './bar-types'
import { BAROFFSET } from './utils'
import Thumb from './thumb'
export default defineComponent({
	props: barProps,
	setup(props, { expose }) {
		const moveX = ref(0)
		const moveY = ref(0)
		const handleScroll = (wrap: HTMLDivElement) => {
			if (wrap) {
				const offsetHeight = wrap.offsetHeight - BAROFFSET
				const offsetWidth = wrap.offsetWidth - BAROFFSET
				moveY.value = ((wrap.scrollTop * 100) / offsetHeight) * props.ratioY
				moveX.value = ((wrap.scrollLeft * 100) / offsetWidth) * props.ratioX
			}
		}
		expose({ handleScroll })
		return () => (
			<>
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
