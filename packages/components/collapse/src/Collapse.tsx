import { defineComponent, h, provide, ref, watch, watchEffect } from "vue"
import { CollapseKey } from "../../utils/injectionKey"
import { collapseEmits, CollapseName, collapseProps } from "./collapse-types"
import { isFunction } from "lodash"
// 定义一个名为Collapse的组件
export default defineComponent({
	name: 'Collapse',
	// 组件的属性定义
	props: collapseProps,
	// 组件发出的事件定义
	emits: collapseEmits,
	setup(props, { emit }) {
		// 初始化活动项的名称列表，与modelValue同步
		const activeIds = ref(props.modelValue)
		const isClick = ref(false)
		// 如果是手风琴模式且活动项多于一个，则抛出错误
		if (props.accordion && activeIds.value.length > 1) {
			console.error('accordion模式下，activeNames最多只能有一个')
		}

		/**
		 * 处理项目点击事件
		 * @param id 点击的项目名称
		 */
		const handleItemClick = (id: CollapseName) => {
			if (isClick.value) {
				return;
			}
			isClick.value = true
			// 如果存在点击前的回调函数，则执行该回调函数
			if (isFunction(props.beforeClick)) {
				props.beforeClick?.(id, activeIds.value.includes(id), () => {
					handleNames(id)
					isClick.value = false
				})
				return
			}
			// 触发点击事件并处理点击后的逻辑
			emit('click', id)
			handleNames(id)
			isClick.value = false
		}
		const handleNames = (id: CollapseName) => {
			let _activeIds: CollapseName[] = [...activeIds.value]
			// 手风琴模式下，只能有一个活动项
			if (props.accordion) {
				_activeIds = id === _activeIds[0] ? [] : [id]
				idupdateActiveIds(_activeIds)
			} else {
				// 非手风琴模式下，活动项可以是多个
				const index = _activeIds.indexOf(id)
				index > -1 ? _activeIds.splice(index, 1) : _activeIds.push(id)
				idupdateActiveIds(_activeIds)
			}
		}

		/**
		 * 更新活动项的名称列表
		 * @param ids 新的活动项名称列表
		 */
		const idupdateActiveIds = (ids: CollapseName[]) => {
			activeIds.value = ids;
			emit('update:modelValue', ids)
			emit('change', ids)
		}

		// 提供内容以供子组件注入
		const content = { activeIds, handleItemClick , ...props }
		watchEffect(() => {
			// 如果是手风琴模式且活动项多于一个，则抛出错误
			if (props.accordion && activeIds.value.length > 1) {
				console.error('accordion模式下，activeNames最多只能有一个')
			}
		})
		// 监听modelValue的变化，以同步更新活动项
		watch(() => props.modelValue, (newVal) => idupdateActiveIds(newVal))
		provide(CollapseKey, content)

		return {
			idupdateActiveIds,
			handleItemClick
		}
	},
	// 渲染函数，定义组件的结构
	render() {
		return (<div class="m-collapse">{this.$slots.default?.()}</div>)
	}
})