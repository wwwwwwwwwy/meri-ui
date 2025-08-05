import {
	defineComponent,
	h,
	ref,
	Ref,
	computed,
	watch,
	nextTick,
	inject,
	ComputedRef
} from 'vue'
import { selectIds, TreeNode, TreeExpose } from '../../tree/src/TreeProps'
import treeSelectProps from './TreeSelectProps'
import _, { isEqual } from 'lodash'
import Tree from '../../tree/src/Tree'
import Select from '../../select/src/Select'
import { Item } from '../../utils/types'
import { FormItemContextKey } from '../../utils/injectionKey'
import { SelectExpose } from '../../select/src/token'

const TreeSelect = defineComponent({
	name: 'TreeSelect',
	props: treeSelectProps,
	emits: ['focus', 'blur', 'update:modelValue', 'change', 'currentNode', 'confirm', 'cancel', 'clear', 'open', 'nodeClick', 'nodeEnter', 'nodeLeave', 'nodeCollapse', 'nodeExpand'],
	setup(props, { slots, attrs, emit, expose }) {
		const FormItemContext = inject(FormItemContextKey, undefined)
		const tree = ref<InstanceType<typeof Tree> & TreeExpose>()
		const select = ref<InstanceType<typeof Select> & SelectExpose>()
		const classNames = ref(new Set(['m-tree-select']))
		//节点props字段处理
		const nodeLabel = props.props.label || 'name'
		const nodeChildren = props.props.children || 'children'
		const source: Ref<TreeNode[]> = ref([])
		const beforeConfirm = (ids: string[] | number[], done: () => void) => {
			if (props.beforeConfirm && typeof props.beforeConfirm === 'function') {
				// 插缝获取已勾选的树节点
				props.beforeConfirm(getConfirmCurrentIds() as string[] | number[], () => {
					done()
				})
			} else {
				done()
			}
		}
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
			maxMenuWidth,
			hasCheckAll,
			searchAsTree,
			checkStrictly
		} = props
		hasConfirm = props.multiple ? hasConfirm : false
		//树扁平化
		const flatten = (list: Array<TreeNode>, lv: number, parent: TreeNode | null) => {

			let arr: Array<TreeNode> = []
			list.forEach(node => {
				//添加select回显文本
				node.parent = parent
				node.lv = lv
				node.showName = props.showParentName ? searchLabel(node) : node[nodeLabel]
				// 多选情况下
				if (props.multiple) {
					// // 父子不联动情况下，所有节点都传入options
					// if (props.checkStrictly || props.searchAsTree) {
					// 	arr.push(node)
					// } else {
					// 	// 父子联动情况下，只传入叶节点
					// 	if (!node[nodeChildren] || node[nodeChildren].length === 0) {
					// 		arr.push(node)
					// 	}
					// }

					arr.push(node)
				} else {
					// 单选情况下，判断是否仅末级节点可选
					if (props.lastStage) {
						if (!node[nodeChildren] || node[nodeChildren].length === 0) {
							arr.push(node)
						}
					} else {
						arr.push(node)
					}
				}

				if (node[nodeChildren] && node[nodeChildren].length) {
					arr = [...arr, ...flatten(node[nodeChildren], lv + 1, node)]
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

		const nodeList: Ref<TreeNode[]> = ref([])
		const nodeMap: ComputedRef<TreeNode> = computed(() => {
			let obj: any = {}
			if (nodeList.value.length > 0) {
				nodeList.value.forEach((i: TreeNode) => {
					obj[i[props.nodeKey]] = i
				})
			}
			return obj
		})
		const updateSource = () => {
			source.value = props.data
			nodeList.value = flatten(source.value, 0, null)
		}
		// 改变节点下子级数据
		const treeChangeField = (list: Array<TreeNode> = [], field: string, value: any, once: boolean = false) => {
			let ids: selectIds[] = []
			list.map((node) => {
				ids.push(node[props.nodeKey])
				if (!(node.disabled && field === 'checked')) {
					node[field] = value
				}
				if (!once && node[nodeChildren] && node[nodeChildren].length) {
					ids = [...ids, ...treeChangeField(node[nodeChildren], field, value)]
				}
			})
			return ids
		}
		// 处理父级勾选状态
		const updateTree = () => {
			const findTarget = (list: Array<TreeNode>) => {
				for (let i = 0; i < list.length; i++) {
					let item = list[i]
					let children: Array<TreeNode> = item[nodeChildren]
					if (children && children.length) {
						findTarget(children)
						let num = 0
						children.some((i: TreeNode) => {
							//正常节点判断勾选状态
							if (i.checked === 'notNull') {
								num = -1
								return true
							} else if (i.checked === 'checked') {
								num++
							}
						})
						let list = children
						if (num === 0) {
							item.checked = 'uncheck'
						} else if (num < 0 || num !== list.length) {
							item.checked = 'notNull'
						} else {
							item.checked = 'checked'
						}
					}
				}
			}
			findTarget(source.value)
		}
		//处理已选中节点状态
		const changeSelectedNode = () => {
			treeChangeField(source.value, 'checked', 'uncheck')
			for (let i = 0; i < treeData.value.length; i++) {
				let id = treeData.value[i]
				let target = nodeMap.value[id] as TreeNode
				//如果父子关联 删除父级 子级同步删除
				if (target) {
					if (!props.checkStrictly && props.multiple && !props.lastStage) {
						//逻辑修改父子联动情况下数据处理
						if (!target[nodeChildren]?.length) {
							target.checked = 'checked'
						}
					} else {
						target.checked = 'checked'
					}
				}
			}
			if (!props.checkStrictly && props.multiple && !props.lastStage) {
				updateTree()
			}
		}
		//下拉面板最大高度
		const maxScrollHeight = 308
		const search = ref('')
		const isOpen = ref(false)
		const selectOpen = (type = true) => {
			setTimeout(async () => {
				let top = await tree.value?.scrollToSelected()
				nextTick(() => {
					select.value?.scrollToPos(top as number)
				})
			}, 100)
			if (type) {
				isOpen.value = true
				emit('open')
			}

		}
		// 监听搜索的值，如果搜索的值为空，则关闭下拉面板
		watch(
			() => search.value,
			(newVal, oldVal) => {
				if (props.searchable && !isEqual(newVal, oldVal) && newVal === '') {
					selectOpen(false)
				}
			}
		)
		const selectData: Ref<selectIds[]> = ref([])
		/**
		 * 树组件的选中数据 id 集合
		 */
		const treeData: Ref<selectIds[]> = ref([])

		/**
		 * 获取结果ID
		 * 如果返回父级ID，则返回所有ID
		 * 如果不返回父级ID，则返回所有叶节点ID
		 * @param ids 
		 * @returns 
		 */
		const getResultIds = (ids: selectIds[]) => {
	
			let result = ids;
			if (props.multiple && !props.returnParentNode && !props.checkStrictly) {
				result = ids.filter(id => {
					const node = nodeMap.value[id] as TreeNode;
					if (node && node[nodeChildren] && node[nodeChildren].length) {
						return false;
					}
					return true;
				});
			}
			return result;
		}

		/**
		 * 更新modelValue
		 * 统一进行是否返回父级的处理
		 * @param ids 
		 */
		const updateModelValue = (ids: selectIds[]) => {
			emit('update:modelValue', getResultIds(ids))
		}

		const updateData = () => {
			selectData.value = treeData.value
			if (selectData.value !== props.modelValue) {
				updateModelValue(selectData.value)
			}
		}

		const getConfirmCurrentIds = () => {
			let currentIds = treeData.value
			if (currentIds !== props.modelValue) {
				let changeIds = _.cloneDeep(currentIds)
				if (!props.checkStrictly && props.returnParentNode) {
					let list: Array<{ lv: number, v: string }> = []
					currentIds.forEach(item => {
						let target = nodeMap.value[item] as TreeNode
						list.push({ lv: target.lv, v: target[props.nodeKey] })
						let parent = target.parent
						while (parent && parent.checked === 'checked') {
							list.push({ lv: parent.lv, v: parent[props.nodeKey] })
							parent = parent.parent
						}
					});
					changeIds = [...new Set(list.sort((a, b) => a.lv - b.lv).map(i => i.v))]
				}
				return changeIds
			}
		}
		const confirm = () => {
			selectData.value = treeData.value
			if (selectData.value !== props.modelValue) {
				updateModelValue(selectData.value)
				let changeIds = _.cloneDeep(selectData.value)
				if (!props.checkStrictly && props.returnParentNode) {
					let list: Array<{ lv: number, v: string }> = []
					selectData.value.forEach(item => {
						let target = nodeMap.value[item] as TreeNode
						list.push({ lv: target.lv, v: target[props.nodeKey] })
						let parent = target.parent
						while (parent && parent.checked === 'checked') {
							list.push({ lv: parent.lv, v: parent[props.nodeKey] })
							parent = parent.parent
						}
					});
					changeIds = [...new Set(list.sort((a, b) => a.lv - b.lv).map(i => i.v))]
				}
				emit('confirm', changeIds)
			}
		}
		const clear = () => {
			treeData.value = selectData.value
			nextTick(() => {
				changeSelectedNode()
				emit('clear')
			})
			// if(!props.hasConfirm){
			// 	emit('clear')
			// }
		}
		const cancel = () => {
			treeData.value = selectData.value
			if (props.hasConfirm) {
				emit('cancel')
			}

		}
		// 监听modelValue，如果modelValue发生变化，则更新selectData
		watch(
			() => props.modelValue,
			newVal => {
				if (!isEqual(newVal, selectData.value)) {
					selectData.value = newVal
				}
			},
			{ immediate: true, deep: true }
		)

		// 监听selectData，如果selectData发生变化，则更新treeData
		watch(
			selectData,
			() => {
				if (!isEqual(treeData.value, selectData.value)) {
					treeData.value = selectData.value
					!isOpen.value && changeSelectedNode()
					// popover未渲染元素时 代替树组件触发change事件 兼容没有初次触发的问题
					if (!tree.value) {
						emit("change", getResultIds(treeData.value))
					}
				}

				// if (!multiple) {
				// 	select.value?.blur()
				// }
				if (FormItemContext) {
					nextTick(() => {
						updateData()
					})
				} else {
					updateData()
				}
			},
			{ immediate: true, deep: true }
		)
		// 监听treeData，如果treeData发生变化，则更新selectData
		watch(
			treeData,
			() => {
				if (!hasConfirm) {
					updateData()
				}
			},
			{ immediate: true }
		)
		// 监听data，如果data发生变化，则更新source
		watch(
			() => props.data,
			() => {
				updateSource()
				!isOpen.value && changeSelectedNode()
			},
			{ immediate: true }
		)
		const treeChange = (ids: selectIds[], node: TreeNode, data: any) => {
			debugger;
			// 单选且初始化时不再触发change事件
			// if(!multiple && !data) return
			if (!multiple && data) {
				select.value?.blur()
			}
			nextTick(() => {
				FormItemContext && data && FormItemContext?.validate('change').catch(() => { })
			})
			emit("change", getResultIds(ids), node, data)
		}
		const blur = () => {
			select.value?.blur()
		}
		const focus = () => {
			select.value?.focus()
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
			onClear: clear,
			onBlur: () => {
				isOpen.value = false
				emit("blur")
			},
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
			valueKey: nodeKey,
			labelKey: nodeLabel,
			maxMenuWidth,
			hasCheckAll,
			searchAsTree,
			checkStrictly,
			beforeConfirm
		}
		const checkAll = (status?: boolean) => {
			tree.value?.checkAll(status)
		}
		const changeExpand = (status?: boolean) => {
			tree.value?.changeExpand(status)
		}
		const treeEventList = {
			onNodeClick: (node: TreeNode) => emit('nodeClick', node),
			onNodeCollapse: (node: TreeNode) => emit('nodeCollapse', node),
			onNodeExpand: (node: TreeNode) => emit('nodeExpand', node),
			onNodeEnter() {
				emit('nodeEnter', ...arguments)
			},
			onNodeLeave() {
				emit('nodeLeave', ...arguments)
			}
		}
		const checkByIds = (ids: selectIds[], status: "checked" | "uncheck" | "notNull") => {
			tree.value?.checkByIds(ids, status)
		}
		// expose({
		// 	checkByIds
		// })
		const renderFn = () => {
			let loadingSlot = props.loading ? { empty: () => <div class="m-treeselect-loading" v-loading={props.loading} element-loading-lottiename="circle" ></div> } : {}
			return (
				<div class={Array.from(classNames.value)}>
					<Select
						ref="select"
						options={nodeList.value as Item[]}
						v-model={selectData.value}
						isTree
						{...selectOptions}
						v-slots={{ ...slots, ...loadingSlot }}
						{...attrs}
						treeSelectCache={treeData.value}
						onUpdateTreeSelectData={(ids: selectIds[]) => {
							treeData.value = ids
						}}
						isShowEmpty={!nodeList.value.length}
					>
						<Tree
							ref="tree"
							class={props.menuSize === 'auto' ? 'isMenuSize' : ''}
							{...props}
							modelValue={treeData.value}
							onUpdate:modelValue={(ids: selectIds[]) => {
								treeData.value = ids
							}}
							returnParentNode={true}
							filterValue={search.value}
							onChange={treeChange}
							// onNodeClick={(node)=>emit('nodeClick',node)}
							{...treeEventList}
							onComfirmInit={!props.hasConfirm ? updateData : null}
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
			blur,
			focus,
			checkByIds
		}
	},
	render() {
		return this.renderFn()
	}
})
export default TreeSelect
