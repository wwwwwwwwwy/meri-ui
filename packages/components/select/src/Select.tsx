import {
	defineComponent,
	h,
	ref,
	computed,
	CSSProperties,
	onMounted,
	StyleValue,
	Teleport,
	watchEffect,
	reactive
} from 'vue'
import { Flow, Item } from '../../utils/types'
import Popup from '../../popup/src/Popup'
import _, { divide, flow } from 'lodash'
import { selectProps, selectEmits, selectSlots } from './SelectProps'
import { templateRef, useElementBounding } from '@vueuse/core'
import { popupParentVarsStyle } from '../../utils/popup'

const Select = defineComponent({
	components: {
		Popup
	},
	name: 'Select',
	props: selectProps,
	emits: selectEmits,
	slots: selectSlots,
	setup(props, { slots, attrs, emit }) {
		// 当前组件
		const target = templateRef<HTMLElement>('target', null)
		// 当前图标
		const refIcon = templateRef<HTMLElement>('icon', null)
		// 当前输入框
		const refInput = templateRef<HTMLElement | HTMLInputElement>('input', null)
		// 当前弹窗的对象
		const redWindow = templateRef<HTMLElement>('window', null)
		// 当前显示的弹窗
		const refPopup = templateRef<HTMLElement>('popup', null)

		// 私有的展开收齐状态
		const selfOpen = ref(false)

		console.log('props.', props.open)

		const open = computed(() => (props.open === void 0 ? selfOpen.value : props.open))

		const windowStyle = reactive<CSSProperties>({})

		const onClick = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			// windowStyle.value = popupParentVarsStyle(target)
			selfOpen.value = !selfOpen.value
			console.log('click', selfOpen.value, open.value)
			// showPop.value = true
			// emit('click', event)
		}

		const getIsCurrentItem = (el: Item): boolean => {
			return props.moduleValue === el.id
		}

		onMounted(() => {
			Object.assign(windowStyle, popupParentVarsStyle(target))
		})

		return () => {
			// 获取按钮是Icon 合适对应得Select
			const classNames = ['m-select']
			const disabled = props.disabled
			if (disabled) classNames.push('disabled')

			const selectProps = {
				...attrs,
				disabled,
				onClick,
				class: classNames
			}

			// 当前显示选中的内容
			const input = props.showSearch ? (
				<input class="inner-select" type="text" value={props.moduleValue} />
			) : (
				<div class="inner-select">{props.moduleValue}</div>
			)
			// 下拉图标
			const icon = <span class={['icon', 'IconUp', open.value ? 'rotate' : '']}></span>
			// 下拉弹窗

			// const windowStyle = popupParentVarsStyle(refTarget)
			// const windowStyle: CSSProperties = {
			// 	position: 'fixed',
			// 	'z-index': 1,
			// 	top: '10px',
			// 	left: '10px',
			// 	paddingTop: '10px'
			// }
			const window = (
				<Teleport to="body">
					<div class="m-select-menu" style={windowStyle}>
						{props.options.map(el => (
							<span class={['m-select-menu-item', getIsCurrentItem(el)]}>{el.name}</span>
						))}
					</div>
				</Teleport>
			)

			// 弹窗的内容
			return (
				<div {...selectProps} ref="target">
					{input}
					{icon}
					{open.value ? window : null}
				</div>
			)
		}
	}
})
export default Select
