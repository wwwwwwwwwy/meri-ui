import { PropType } from 'vue'
export type TreeNode = {
	/**
	 * 节点id
	 */
	id: string | number
	/**
	 * 节点名称
	 */
	name?: string
	/**
	 * 节点是否展开
	 */
	open?: boolean
	/**
	 * 是否选中
	 */
	checked?: string
	/**
	 * 节点是否可见
	 */
	visible?: boolean
	/**
	 * 节点子节点
	 */
	children?: Array<TreeNode>
	/**
	 * 节点父节点
	 */
	parent?: TreeNode | null
	/**
	 * 节点是否禁用
	 */
	uncheckable?: boolean
	/**
	 * 节点层级
	 */
	lv: number
	/**
	 * 节点是否禁用（默认 false）
	 */
	disabled?: boolean
	[key: string]: any
}
export type NodeProps = {
	/**
	 * 节点label字段 默认 name
	 */
	label?: string
	/**
	 * 需要添加到节点DOM上面的样式类
	 */
	class?: string
	/**
	 * 节点子节点字段 默认 children
	 */
	children?: string
}
export type selectIds = string | number

const treeProps = {
	/**
	 * 树形数据
	 */
	data: {
		type: Array as PropType<Array<TreeNode>>,
		default: () => {
			return []
		}
	},
	/**
	 * 节点唯一key
	 */
	nodeKey: {
		type: String as PropType<string>,
		default: 'id'
	},
	/**
	 * 是否多选
	 */
	multiple: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 节点信息
	 */
	props: {
		type: Object as PropType<NodeProps>,
		default: () => {
			return {}
		}
	},
	/**
	 * 默认展开全部
	 */
	defaultExpandAll: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 是否返回半选状态的数据
	 */
	notNull: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	/**
	 * 在复选框的情况下是否严格的遵循父子不互相关联的做法
	 */
	checkStrictly: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 水平缩进长度
	 */
	indent: {
		type: Number as PropType<number>,
		default: 24
	},
	/**
	 * 仅末级可选
	 */
	lastStage: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 多选情况下是否返回父级已勾选节点信息
	 */
	returnParentNode: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 节点高度，节点较多虚拟滚动时使用
	 */
	itemHeight: {
		type: Number as PropType<number>,
		default: 40
	},
	/**
	 * 是否开始虚拟列表
	 */
	virtual: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 树过滤方法
	 */
	filterNodeMethod: {
		type: Function as PropType<Function>,
	},
	/**
	 * 多选状态下是否将check动作同行点击事件分离
	 */
	detachCheckAction: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 父子关联状态下是否忽略禁用项计算
	 */
	ignoreDisabled: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	height: {
		type: Number as PropType<number>,
		default: 0
	},
	modelValue: {
		type: Array as PropType<selectIds[]>,
		default: []
	},
	/**
	 * 树只可展开收起不做选中处理
	 */
	readonly: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	filterValue: {
		type: String as PropType<string>,
		default: ''
	},
	/**
	 * 是否将hover动作分离
	 */
	detachHoverAction: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	prefix: {
		type: String as PropType<string>,
		default: ''
	},
	widthAuto: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 只提供给 TreeSelect 组件使用，用于标识是否是树选择组件，如果是树选择组件，则不触发 change 事件
	 */
	isTreeSelect: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	maxScrollHeight: {
		type: Number as PropType<number>,
		default: 308
	},
	searchShowParentName: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	selectedExpand: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	setNodeClass: {
		type: Function as PropType<(node: TreeNode) => string>
	},
	/**
	 * 多选情况下是否开启行高亮
	 */
	multipleHighlight:{
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 手动指定高亮行id
	 */
	highlightItem:{
		type: String as PropType<string>,
		default: ''
	},
	/**
	 * 多选高亮情况下 勾选是否高亮当前行
	 */
	checkHighlight:{
		type: Boolean as PropType<boolean>,
		default: true
	},
	/**
	 * 禁用节点是否显示高亮
	 */
	highlightDisabled:{
		type: Boolean as PropType<boolean>,
		default: true
	},
	/**
	 * 搜索结果是否以tree结构展示，跟命中节点无关系的节点过滤不作展示
	 */
	searchAsTree:{
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * 是否懒加载节点
	 */
	lazy:{
		type: Boolean as PropType<boolean>,
		default: false
	},
	/**
	 * lazy时load函数
	 */
	load:{
		type: Function as PropType<(node: TreeNode,fn:Function) => void>
	},
	/**
	 * 点击节点前回调
	 */
	beforeClick:{
		type: Function as PropType<(curNode: TreeNode,prevNode: TreeNode|null,fn:Function,type:string) => void>
	},
	/**
	 * 是否根据data变化自动计算节点选中状态
	 */
	dataAutoSelect:{
		type: Boolean as PropType<boolean>,
		default: true
	}
}

export interface TreeExpose {
	scrollToSelected: () => Promise<number>;
	checkAll: (status?: boolean) => void;
	changeExpand: (status?: boolean) => void;
	checkByIds: (ids: selectIds[], status: "checked" | "uncheck" | "notNull") => void;
}

export default treeProps
