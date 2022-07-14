import {
	templateRef,
	useEventListener,
	useVirtualList,
	UseVirtualListItem,
	useElementSize,
	useTemplateRefsList
} from '@vueuse/core'
import {
	defineComponent,
	h,
	ref,
	Transition,
	PropType,
	toRaw,
	Ref,
	VNode,
	computed,
	Fragment,
	watch,
	nextTick,
	reactive,
	ComponentPublicInstance
} from 'vue'
import treeProps, { TreeNode, selectIds } from '../../tree/src/TreeProps'
import '../styles/index.less'
import _ from 'lodash'
import Tree from '../../tree/src/Tree'
import Select from '../../select/src/Select'
import { Item } from '../../utils/types'
const TreeSelect = defineComponent({
	name: 'TreeSelect',
	props: treeProps,
	emits: ['focus', 'blur', 'update:modelValue', 'change', 'currentNode'],
	setup(props, { slots, attrs, emit, expose }) {
		const tree = ref<InstanceType<typeof Tree>>()
		const source: Array<TreeNode> = _.clone(props.data)
		const classNames = ref(new Set(['m-tree-select']))
		//节点props字段处理
		const nodeLabel = props.props.label || 'name'
		const nodeChildren = props.props.children || 'children'

		const selected = ref([])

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
        watch(selected,()=>{
            console.log(selected.value)
        })
		const renderFn = () => {
			return (
				<div class={Array.from(classNames.value)}>
					<Select
						options={options.value as Item[]}
						v-model={selected.value}
						multiple={props.multiple}
						mode="tags"
						onSearch={word => (search.value = word)}
						searchable
					>
						<Tree {...props} v-model={selected.value} filterNodeMethod={search.value} />
					</Select>
				</div>
			)
		}
		return {
			renderFn
		}
	},
	render() {
		return this.renderFn()
	}
})
export default TreeSelect
