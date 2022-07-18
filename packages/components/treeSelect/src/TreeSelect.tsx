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
		nextTick
} from 'vue'
import { selectIds, TreeNode } from '../../tree/src/TreeProps'
import treeSelectProps from './TreeSelectProps'
import '../styles/index.less'
import _, { isEqual } from 'lodash'
import Tree from '../../tree/src/Tree'
import Select from '../../select/src/Select'
import { Item } from '../../utils/types'
const TreeSelect = defineComponent({
	name: 'TreeSelect',
	props: treeSelectProps,
	emits: ['focus', 'blur', 'update:modelValue', 'change', 'currentNode'],
	setup(props, { slots, attrs, emit, expose }) {
		const tree = ref<InstanceType<typeof Tree>>()
		const select = ref<InstanceType<typeof Select>>()
		const source: Array<TreeNode> = _.clone(props.data)
		const classNames = ref(new Set(['m-tree-select']))
		//节点props字段处理
		const nodeLabel = props.props.label || 'name'
		const nodeChildren = props.props.children || 'children'

		const selected:Ref<selectIds[]> = ref([])

		//将树数据转成一维数组给select组件回显使用
		const options = computed(() => {
			return flatten(source,null)
		})

		//树扁平化
		const flatten = (list: Array<TreeNode>,parent:TreeNode | null) => {
			let arr: Array<TreeNode> = []
			list.forEach(node => {
				//添加select回显文本
					node.parent = parent
					node.showName = searchLabel(node)
				arr.push(node)
				if (node[nodeChildren] && node[nodeChildren].length) {
					arr = [...arr, ...flatten(node[nodeChildren],node)]
				}
			})
			return arr
		}
		//获取select回显label
		const searchLabel = (node: TreeNode) => {
			let current = node
			let list = [node[nodeLabel]]
			if (!props.checkStrictly) {
				while (current.parent) {
					list.unshift(current.parent[nodeLabel])
					current = current.parent
				}
			}
			return list.join('/')
		}

		const search = ref('')
		const selectOpen = ()=>{
			// tree.value!.scrollToSelected()
		}
		watch(()=>props.modelValue,(newVal)=>{
			console.log(newVal)
			selected.value = newVal
		},{immediate:true})
		watchEffect(()=>{
			nextTick(()=>{
				if(!props.hasConfirm){
					console.log(selected.value)
					emit('update:modelValue',selected.value)
					if(selected.value.length===1 && !props.multiple){
	
					}
				}
			})
		})
		const updateData=()=>{
			console.log(8888)
			nextTick(()=>{
				emit('update:modelValue',selected.value)
			})
		}
		watch(search,()=>{
			console.log(search.value)
		})
		watch(selected,()=>{
			console.log(selected.value)
			setTimeout(() => {
				console.log(selected.value)
			}, 2000);
		})

		const treeChange = (ids:selectIds[],node:TreeNode)=>{
			if(!props.multiple && node){
				nextTick(()=>{
					// select.value!.blur()
				})
			}
			emit("change",ids,node)
		}
		const renderFn = () => {
			return (
				<div class={Array.from(classNames.value)}>
					<Select
						ref="select"
						disabled={props.disabled}
						options={options.value as Item[]}
						v-model={selected.value}
						multiple={props.multiple}
						mode={props.mode}
						onSearch={word => (search.value = word)}
						searchable={props.searchable}
            hasConfirm={props.hasConfirm}
						onFocus={selectOpen}
						onConfirm={updateData}
						onRemove={updateData}
						onClear={updateData}
					>
						<Tree ref="tree" {...props} v-model={selected.value} filterNodeMethod={search.value} onChange={treeChange}/>
					</Select>
				</div>
			)
		}
		return {
			renderFn,
			tree,
			select
		}
	},
	render() {
		return this.renderFn()
	}
})
export default TreeSelect
