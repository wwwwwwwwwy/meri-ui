import {
	defineComponent,
	h,
	ref,
	Ref,
	computed,
	watch,
	watchEffect,
	onUnmounted,
	onMounted,
	nextTick,
	inject
} from 'vue'
import { selectIds, TreeNode } from '../../tree/src/TreeProps'
import treeSelectProps from './TreeSelectProps'
// import '../styles/index.less'
import _, { isEqual } from 'lodash'
import Tree from '../../tree/src/Tree'
import Select from '../../select/src/Select'
import { Item } from '../../utils/types'
import { FormItemContextKey } from '../../utils/injectionKey'

const TreeSelect = defineComponent({
	name: 'TreeSelect',
	props: treeSelectProps,
	emits: ['focus', 'blur', 'update:modelValue', 'change', 'currentNode','confirm','cancel','clear','open','nodeClick','nodeEnter','nodeLeave','nodeCollapse','nodeExpand'],
	setup(props, { slots, attrs, emit, expose }) {
		const FormItemContext = inject(FormItemContextKey, undefined)
		const tree = ref<InstanceType<typeof Tree>>()
		const select = ref<InstanceType<typeof Select>>()
		const classNames = ref(new Set(['m-tree-select']))
		//节点props字段处理
		const nodeLabel = props.props.label || 'name'
		const nodeChildren = props.props.children || 'children'
		const source = computed(() => {
			return _.cloneDeep(props.data)
		})
		//将树数据转成一维数组给select组件回显使用
		const options = computed(() => {
			return flatten(source.value, null)
		})

		let {
			clearable,
			searchable,
			hasConfirm,
			disabled,
			multiple,
			mode,
			menuSize,
			maxTagCount,
			placeholder,
			autoClearSearch,
			size,
			maxTagTextLength,
			prefix,
			noborder,
			panelSearchable,
			nodeKey,
		} = props
		hasConfirm = props.multiple ? hasConfirm : false
		//树扁平化
		const flatten = (list: Array<TreeNode>, parent: TreeNode | null) => {
			let arr: Array<TreeNode> = []
			list.forEach(node => {
				//添加select回显文本
				node.parent = parent
				node.showName = props.showParentName ? searchLabel(node) : node[nodeLabel]
				arr.push(node)
				if (node[nodeChildren] && node[nodeChildren].length) {
					arr = [...arr, ...flatten(node[nodeChildren], node)]
				}
			})
			return arr
		}
		//获取select回显label
		const searchLabel = (node: TreeNode) => {
			let current = node
			let list = [node[nodeLabel]]
			// if (!props.checkStrictly) {
				while (current.parent) {
					list.unshift(current.parent[nodeLabel])
					current = current.parent
				// }
			}
			return list.join('/')
		}

		//下拉面板最大高度
		const maxScrollHeight = 308
		const search = ref('')
		const selectOpen =  (type = true) => {
			setTimeout(async() => {
				let top = await tree.value!.scrollToSelected()
				nextTick(() => {
					select.value?.scrollToPos(top as number)
				})
			}, 100)
			if (type) {
				emit('open')
			}

		}
		watch(
			() => search.value,
			(newVal, oldVal) => {
				if (props.searchable && !isEqual(newVal, oldVal) && newVal === '') {
					selectOpen(false)
				}
			}
		)
		const selectData: Ref<selectIds[]> = ref([])
		const treeData: Ref<selectIds[]> = ref([])

		const updateData = () => {
			selectData.value = treeData.value
			if(selectData.value!==props.modelValue){
				emit('update:modelValue', selectData.value)
			}
		}
		const confirm = () => {
			selectData.value = treeData.value
			if(selectData.value!==props.modelValue){
				emit('update:modelValue', selectData.value)
				emit('confirm',selectData.value)
			}

		}
		const clear = () => {
			treeData.value = selectData.value
			emit('clear')
			// if(!props.hasConfirm){
			// 	emit('clear')
			// }
		}
		const cancel = () => {
			treeData.value = selectData.value
			if(props.hasConfirm){
				emit('cancel')
			}

		}
		watch(
			() => props.modelValue,
			newVal => {
				if (!isEqual(newVal, selectData.value)) {
					selectData.value = newVal
				}
			},
			{ immediate: true,deep:true }
		)

		watch(
			selectData,
			() => {
					if(!isEqual(treeData.value, selectData.value)){
						treeData.value = selectData.value
						// popover未渲染元素时 代替树组件触发change事件 兼容没有初次触发的问题
						if(!tree.value){
							emit("change",treeData.value)
						}
					}

					// if (!multiple) {
					// 	select.value?.blur()
					// }
					nextTick(() => {
						updateData()
					})
			},
			{ immediate: true, deep:true }
		)
		watch(
			treeData,
			() => {
				if (!hasConfirm) {
					updateData()
				}
			},
			{ immediate: true }
		)
		const treeChange = (ids: selectIds[], node: TreeNode, data: any) => {
			// 单选且初始化时不再触发change事件
			// if(!multiple && !data) return
			if (!multiple && data) {
				select.value?.blur()
			}
			nextTick(()=>{
				FormItemContext && data && FormItemContext?.validate('change').catch(() => { })
			})

			emit("change", ids, node,data)
		}
		const blur = ()=>{
			select.value?.blur()
		}
		const selectOptions = {
			disabled,
			multiple,
			mode,
			searchable,
			hasConfirm,
			clearable,
			onConfirm: confirm,
			onCancel: cancel,
			onFocus: selectOpen,
			onClear:clear,
			onBlur:()=>emit("blur"),
			onSearch: (word: string) => (search.value = word),
			menuSize,
			maxScrollHeight,
			maxTagCount,
			placeholder,
			autoClearSearch,
			size,
			maxTagTextLength,
			prefix,
			noborder,
			panelSearchable,
			valueKey:nodeKey,
			labelKey:nodeLabel
		}
		const checkAll = (status?: boolean) => {
			tree.value?.checkAll(status)
		}
		const changeExpand = (status?: boolean) => {
			tree.value?.changeExpand(status)
		}
		const treeEventList = {
			onNodeClick:(node:TreeNode)=>emit('nodeClick',node),
			onNodeCollapse:(node:TreeNode)=>emit('nodeCollapse',node),
			onNodeExpand:(node:TreeNode)=>emit('nodeExpand',node),
			onNodeEnter(){
				emit('nodeEnter',...arguments)
			},
			onNodeLeave(){
				emit('nodeLeave',...arguments)
			}
		}
		const renderFn = () => {
			let loadingSlot = props.loading?{empty:()=><div class="m-treeselect-loading" v-loading={props.loading} element-loading-lottiename="circle" ></div>}:{}
			return (
				<div class={Array.from(classNames.value)}>
					<Select
						ref="select"
						options={options.value as Item[]}
						v-model={selectData.value}
						isTree
						{...selectOptions}
						v-slots={{...slots,...loadingSlot}}
						{...attrs}
					>
						<Tree
							ref="tree"
							class={props.menuSize === 'auto' ? 'isMenuSize' : ''}
							{...props}
							v-model={treeData.value}
							filterValue={search.value}
							onChange={treeChange}
							// onNodeClick={(node)=>emit('nodeClick',node)}
							{...treeEventList}
							onComfirmInit={updateData}
							isTreeSelect
							v-slots={slots}
							maxScrollHeight={maxScrollHeight}
							{...attrs}
						>
						</Tree>
					</Select>
				</div>
			)
		}
		return {
			renderFn,
			tree,
			select,
			checkAll,
			changeExpand,
			blur
		}
	},
	render() {
		return this.renderFn()
	}
})
export default TreeSelect
