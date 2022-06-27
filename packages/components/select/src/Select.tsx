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
	Transition,
	toRaw,
	reactive,
	nextTick
} from 'vue'
import { Flow, Item } from '../../utils/types'
import Popup from '../../popup/src/Popup'
import _, { divide, flow } from 'lodash'
import { selectProps, selectEmits, selectSlots } from './SelectProps'
import { templateRef, onClickOutside } from '@vueuse/core'
import { usePopupStyle } from './usePopupStyle'
import modelVue from '../../checkbox/test/model.vue'
import iconClear from '../assets/clear.svg'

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
		const selfValue = ref('')
		const isActive = ref(false)

		console.log('props.', props.open)

		const open = computed(() => (props.open === void 0 ? selfOpen.value : props.open))

		const onClick = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			isActive.value = true
			// windowStyle.value = popupParentVarsStyle(target)
			selfOpen.value = !selfOpen.value
			// console.log('click', selfOpen.value, open.value)
			// showPop.value = true
			// emit('click', event)
		}

		const getIsCheck = (el: Item): boolean => {
			if (typeof props.modelValue === 'string') {
				return props.modelValue === el.id
			}
			if (Array.isArray(props.modelValue)) {
				return props.modelValue.includes(el.id)
			}
			return false
		}

		const handleClickItem = (el: Item): void => {
			if (props.mode === 'default') {
				selfOpen.value = false
			}
			selfValue.value = el.name
			emit('update:modelValue', el.id)
		}

		const handleClear = (event: MouseEvent) => {
			event.stopPropagation()
			selfValue.value = ''
		}

		onClickOutside(target, event => {
			selfOpen.value = false
			isActive.value = false
		})

		const { windowStyle } = usePopupStyle(target, 10)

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
				<input
					class="inner-select"
					size={props.size}
					active={isActive.value}
					type="text"
					value={selfValue.value}
				/>
			) : (
				<div class="inner-select" size={props.size} active={isActive.value}>
					{slots.prefix ? <span class="inner-select-prefix">{slots.prefix?.()}</span> : null}
					{selfValue.value ? selfValue.value : <span class="placeholder">{props.placeholder}</span>}
				</div>
			)
			// 下拉图标
			const icon = <span class={['icon', 'IconUp', open.value ? 'rotate' : '']}></span>
			const clearIcon = (
				<span
					class="icon"
					onClick={(e: MouseEvent) => {
						handleClear(e)
					}}
				>
					<img src={iconClear}></img>
				</span>
			)
			// 下拉弹窗
			const window = (
				<Teleport to="body">
					<Transition name="zoom-in-top">
						{open.value ? (
							<div class="m-select-menu" size={props.size} style={toRaw(windowStyle.value)}>
								{props.options.map(el => (
									<span
										class={['m-select-menu-item']}
										checked={getIsCheck(el)}
										onClick={() => {
											handleClickItem(el)
										}}
									>
										{el.name}
									</span>
								))}
							</div>
						) : null}
					</Transition>
				</Teleport>
			)

			// 弹窗的内容
			return (
				<div {...selectProps} ref="target">
					{input}
					{selfValue.value && props.allowClear ? clearIcon : icon}
					{window}
				</div>
			)
		}
	}
})
export default Select
