/*
 * @Autor: gaoming
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2025-03-31
 * @Description:
 * @Date: 2023-11-13
 * @FilePath: \meri-ui\packages\components\tree\src\Tree.tsx
 */
import { templateRef, useEventListener,useVirtualList,UseVirtualListItem,useElementSize,useTemplateRefsList,useIntersectionObserver,useElementVisibility } from '@vueuse/core';
import { defineComponent, h, ref ,Transition,PropType,toRaw, Ref, VNode, computed,Fragment,watch, nextTick,reactive,onMounted, watchEffect, inject, ComputedRef } from 'vue';
import treeProps, {selectIds, TreeNode} from "./TreeProps"
// import '../styles/index.less'
import Checkbox from '../../checkbox/src/Checkbox';
import {State} from'../../checkbox/src/CheckboxProps'
import {IconMeriComponentArrowDown,IconMeriComponentButtonGrey} from 'meri-icon'
import _, { isEqual,cloneDeep,escapeRegExp } from 'lodash'
import { FormItemContextKey } from '../../utils/injectionKey';
import {vEllipsis} from '../../utils/ellipsis'
const Tree = defineComponent({
    name: "Tree",
    props: treeProps,
    emits: ["focus", "blur", "update:modelValue","change","currentChange","comfirmInit","nodeClick","nodeEnter","nodeLeave","nodeCollapse","nodeExpand"],
    directives: {
        ellipsis: vEllipsis
    },
    setup(props, { slots, attrs, emit }) {
        const FormItemContext = inject(FormItemContextKey, undefined)
        //获取容器高度赋值给虚拟列表
        const mTree = templateRef<HTMLElement>('mTree', null)
        const treeHeight = props.height || reactive(useElementSize(mTree)).height
        const classNames = ref(new Set(['m-tree']));
        const source:Ref<TreeNode[]> = ref([])
        //节点props字段处理
        const nodeLabel = props.props.label || 'name'
        const nodeChildren = props.props.children || 'children'
        const nodeClassNames = ref(new Set(['m-tree-node']));
        if(props.props.class){
            nodeClassNames.value.add(props.props.class)
        }
        //当前高亮节点
        const currentNode:Ref<TreeNode|null> = ref(null)

        const selected:Ref<Set<TreeNode>> = ref(new Set())
        const searchSelected:Ref<Set<TreeNode>> = ref(new Set())
        //当前选中节点
        const currentSelectNode:Ref<TreeNode|null> = ref(null)
        const maxLv = ref(0)
        //将树扁平化转为一维数组，解决虚拟列表问题
        const flatten = (list:Array<TreeNode>,lv:number,parent:TreeNode|null)=>{
            let arr:Array<TreeNode> = []
            list.forEach((node)=>{
                maxLv.value = Math.max(maxLv.value,lv)
                node.lv = lv
                if(!('visible' in node)){
                    node.visible = props.defaultExpandAll || lv===0
                }
                node.parent = parent
                node.disabled = node.disabled || node.uncheckable || false
                arr.push(node)
                if(node[nodeChildren]&&node[nodeChildren].length){
                    arr = [...arr,...flatten(node[nodeChildren],lv+1,node)]
                }
            })
            return arr
        }
        // 展开到节点
        const openNode = (node:TreeNode,openStatus:boolean=true)=>{
            node.visible = true
            let parent = node.parent
            while(parent && !parent.open){
                parent.open = true
                parent.visible = true
                parent = parent.parent
            }
        }
        // 全部节点展开或收起
        const changeExpand = (openStatus:boolean=true)=>{
            nodeList.value.forEach(node=>{
                node.open = !!openStatus
                node.visible = !!openStatus
            })
        }
        // 改变节点下子级数据
        const treeChangeField = (list:Array<TreeNode>=[],field:string,value:any,once:boolean=false) =>{
            let ids:selectIds[] = []
            list.map((node)=>{
                //忽略禁用项
                ids.push(node[props.nodeKey])
                // if(!(node.disabled && ignoreDisabled)){
                //     node[field] = value
                // }
                if (!(node.disabled && field === 'checked')) { 
                    node[field] = value
                    if(field==='open'){
                        node.visible = value
                    }
                }
                if(!once && node[nodeChildren] && node[nodeChildren].length){
                    ids = [...ids,...treeChangeField(node[nodeChildren],field,value)]
                }
            })
            return ids
        }
        const nodeList:Ref<TreeNode[]> = ref([])
        const nodeMap:ComputedRef<TreeNode> = computed(()=>{
            let obj = {}
            if(nodeList.value.length>0){
                nodeList.value.forEach((i:TreeNode)=>{
					obj[i[props.nodeKey]]=i
				})
            }
            return obj
        })
        const updateSource = ()=>{
            source.value = props.data
            nodeList.value = flatten(source.value,0,null)
        }
        props.modelValue.forEach(item=>{
            let target = nodeList.value.find(i=>{
                return i[props.nodeKey]===item
            })
            target && selected.value.add(target)
        })
        // 处理父级勾选状态
        const updateTree = ()=>{
            const findTarget = (list:Array<TreeNode>)=>{
                for(let i = 0;i<list.length;i++){
                    let item = list[i]
                    let children:Array<TreeNode> = item[nodeChildren]
                    if(children && children.length){
                        findTarget(children)
                        let num = 0
                        children.some((i:TreeNode)=>{
                            //正常节点判断勾选状态
                            if(i.checked ==='notNull'){
                                num=-1
                                return true
                            }else if(i.checked === 'checked'){
                                num++
                            }
                        })
                        let list = children
                        if(num===0){
                            item.checked = 'uncheck'
                        }else if(num<0 || num!==list.length){
                            item.checked = 'notNull'
                        }else{
                            item.checked = 'checked'
                        }
                    }
                }
            }
            findTarget(source.value)
        }
        // 更新选中节点信息
        const updateSelected = ()=>{
            selected.value.clear()
            const changeSelected = (list:Array<TreeNode>)=>{
                list.forEach((node:TreeNode)=>{
                    if(node.checked==='checked' || (node.checked==='notNull' && props.notNull)){
                        if(props.multiple && !props.checkStrictly){
                            if(!node[nodeChildren]?.length){
                                selected.value.add(node)
                            }
                        }else if(!(props.lastStage && node[nodeChildren]?.length) || !node.disabled){
                            selected.value.add(node)
                        }
                    }
                    if(node[nodeChildren] && node[nodeChildren].length){
                        changeSelected(node[nodeChildren])
                    }
                })
            }
            changeSelected(source.value)
        }
        // 节点点击事件
        const emitNodeClick = (node:TreeNode)=>{
            emit("nodeClick", node)
        }
        //触发change事件
        const emitChange = (node?:TreeNode)=>{
            let allSelected = Array.from(toRaw(selected.value))
            // debugger
            // allSelected = props.checkStrictly?allSelected:props.returnParentNode?allSelected:allSelected.filter((node:TreeNode)=>!node[nodeChildren] || node[nodeChildren].length<1)
            currentSelectNode.value = node || null
            let ids = allSelected.map((node)=>node[props.nodeKey])
            let changeIds = cloneDeep(ids)
            if(!props.checkStrictly && props.returnParentNode){
                let list:Array<{lv:number,v:string}> = []
                allSelected.forEach(item => {
                    list.push({lv:item.lv,v:item[props.nodeKey]})
                    let parent = item.parent
                    while(parent && parent.checked==='checked'){
                        // if(parent.checked==='checked' || (parent.checked==='notNull' && props.notNull)){
                        list.push({lv:parent.lv,v:parent[props.nodeKey]})
                        parent = parent.parent
                    }
                });
                changeIds = [...new Set(list.sort((a,b)=>a.lv-b.lv).map(i=>i.v))]
            }
            let changeNode = node
            if(!changeNode){
                changeNode = []
                selected.value.forEach((node)=>{
                    (changeNode as TreeNode[]).push(node)
                })
                if(!props.multiple){
                    changeNode = changeNode[0]
                }
            }
            emit("change", changeIds, changeNode,node)
            emit("update:modelValue",ids)
            if(props.isTreeSelect && !node){
                emit("comfirmInit")
            }
        }
        //处理已选中节点状态
        const changeSelectedNode = () =>{
            treeChangeField(source.value,'checked','uncheck')
            for(let i = 0;i<props.modelValue.length;i++){
                let id = props.modelValue[i]
                let target = nodeMap.value[id] as TreeNode
                //如果父子关联 删除父级 子级同步删除
                if(target){
                    if(!props.checkStrictly && props.multiple && !props.lastStage){
                        //逻辑修改父子联动情况下数据处理
                        if(!target[nodeChildren]?.length){
                            target.checked = 'checked'
                        }
                    }else{
                            target.checked = 'checked'
                    }
                    // 当前选中节点展开，如果配置currentExpand为false或者为虚拟列表 则不展开选中项
                    if(props.selectedExpand && !props.virtual){
                        openNode(target)
                    }
                }
            }
            if(!props.checkStrictly && props.multiple && !props.lastStage){
                updateTree()
            }
            let oldSelected = cloneDeep(selected.value)
            updateSelected()
            if(!isEqual(oldSelected,selected.value)){
                emitChange()
            }
        }
        changeSelectedNode()

        //节点点击事件
        //更新当前节点信息
        const updateCurrentNode = (node?:TreeNode | undefined)=>{
            // 如果没有节点信息 查询高亮节点是否存在
            if(!node){
                if(props.highlightItem && typeof props.highlightItem ==='string'){
                    node = nodeList.value.find(node=>node[props.nodeKey]===props.highlightItem)
                    if(!node){
                        return
                    }
                }else{
                    return
                }
            }
            if(currentNode.value === node){
                return
            }
            // 配置禁用节点禁用高亮后 阻止交互
            if(!props.highlightDisabled && node.disabled){
                return
            }
            // 当前高亮节点展开父节点
            openNode(node)
            currentNode.value = node
            emit('currentChange',node)
        }
        //全部展开菜单
        watch(()=>props.data,(newVal,oldVal)=>{
            if(!isEqual(newVal,source.value)){
                // 更新数据源
                updateSource()
                // 若配置全部展开 则修改节点展开状态
                if(props.defaultExpandAll){
                    treeChangeField(source.value,'open',true)
                }else{
                    // 根据父级节点展开状态展开节点
                    nodeList.value.forEach((node:TreeNode)=>{
                        if(node.parent && node.parent.open){
                            openNode(node)
                        }
                    })

                }
                props.dataAutoSelect && changeSelectedNode()
                updateCurrentNode()
            }
        },{immediate:true,deep:true})

        //监听modelValue变化
        watch(()=>props.modelValue,(newVal,oldVal)=>{
            let oldSelected = Array.from(selected.value).map(i=>i[props.nodeKey])
            if(!isEqual(newVal,oldSelected)){
                // treeChangeField(source.value,'checked','uncheck')
                // for(let i = 0;i<props.modelValue.length;i++){
                //     let id = props.modelValue[i]
                //     let target = nodeList.value.find((node:TreeNode)=>node[props.nodeKey]===id) as TreeNode
                //     //如果父子关联 删除父级 子级同步删除
                //     if(target){
                //         if(!props.checkStrictly && props.multiple && !props.lastStage){
                //             // if(props.returnParentNode){
                //             //     if(target.parent && (!props.modelValue.includes(target.parent[props.nodeKey]) || target.parent.checked==='uncheck')){
                //             //         target.checked = 'uncheck'
                //             //     }else{
                //             //         if(target[nodeChildren]?.length){
                //             //             let num = 0;
                //             //             let children:Array<TreeNode> = target[nodeChildren]
                //             //             children.forEach((node:TreeNode)=>{
                //             //                 if(props.modelValue.includes(node[props.nodeKey])){
                //             //                     num++
                //             //                 }
                //             //             })
                //             //             let list = props.ignoreDisabled?children.filter(k=>!k.disabled):children
                //             //             if(num===0){
                //             //                 target.checked = 'uncheck'
                //             //             }else if(num<0 || num!==list.length){
                //             //                 target.checked = 'notNull'
                //             //             }else{
                //             //                 target.checked = 'checked'
                //             //             }

                //             //         }else{
                //             //             target.checked = 'checked'
                //             //         }
                //             //     }
                //             // }else{
                //             //     !target[nodeChildren]?.length && (target.checked = 'checked')
                //             // }

                //             //逻辑修改父子联动情况下数据处理
                //             if(!target[nodeChildren]?.length){
                //                 target.checked = 'checked'
                //             }
                //         }else{
                //             target.checked = 'checked'
                //         }
                //     }
                // }
                // if(!props.checkStrictly && props.multiple && !props.lastStage){
                //     updateTree()
                // }
                // let oldSelected = cloneDeep(selected.value)
                // updateSelected()
                // if(!isEqual(oldSelected,selected.value)){
                //     emitChange()
                // }
                changeSelectedNode()
            }
        },{immediate:false,deep:true})


        //判断当前节点下可选项是否全部选中
        const allChecked = (node:TreeNode)=>{
            return node[nodeChildren].every((item:TreeNode)=>{
                if(!item.disabled && (!item.checked || item.checked==='uncheck')){
                    return false
                }
                if(item[nodeChildren]){
                    return allChecked(item)
                }
                return true
            })
        }



        // 失去焦点事件
        useEventListener(mTree, 'blur', () => {
        })
        // active
        useEventListener(mTree, 'active', () => {
        })


        watch(()=>props.highlightItem,(newVal,oldSelected)=>{
            let oldVal = currentNode.value?currentNode.value[props.nodeKey]:''
            if(!isEqual(newVal,oldVal) && newVal && typeof newVal ==='string'){
                let target =nodeList.value.find(node=>node[props.nodeKey]===newVal)
                if(target){
                    updateCurrentNode(target)
                }
            }
        },{immediate:true,deep:true})

        watch(()=>props.filterValue,(newVal,oldVal)=>{
            if(!isEqual(newVal,oldVal) && !newVal){
                Array.from(searchSelected.value).forEach(node=>{
                    if(node.checked==='checked'){
                        openNode(node)
                    }
                })
                searchSelected.value.clear()
            }
        },{deep:true})
        watch(()=>props.filterNodeMethod,(newVal,oldVal)=>{
            if(!isEqual(newVal,oldVal) && !newVal){
                Array.from(searchSelected.value).forEach(node=>{
                    if(node.checked==='checked'){
                        openNode(node)
                    }
                })
                searchSelected.value.clear()
            }
        },{deep:true})
        //操作父级展开操作
        const handleOpen =async (node:TreeNode)=>{
            // let field = props.searchAsTree && (props.filterValue || props.filterNodeMethod)?'_tree_search_isOpen':'open'
            // const showSearch = typeof props.filterNodeMethod==='function'?props.filterValue:props.filterNodeMethod || props.filterValue
            let field = hasFilter.value && props.searchAsTree && searchTreeData.value.length>0?'_tree_search_isOpen':'open'
            const open = ()=>{
                if(node[nodeChildren]?.length){
                    emit(node[field]?'nodeCollapse':'nodeExpand',node)
                    node[field] = !node[field]
                    if(node[field]){
                        treeChangeField(node[nodeChildren],'visible',true,true)
                    }else{
                        treeChangeField(node[nodeChildren],'visible',false,false)
                        treeChangeField(node[nodeChildren],field,false,false)
                    }
                }
            }
            // // 此处添加逻辑判断lazy情况下调用load方法
            if(props.lazy && (!node[nodeChildren]?.length && !node._tree_lazy_isLoaded)){
                if(props.load){
                    node._tree_lazy_loading = true
                    props.load(node,(children:TreeNode[])=>{
                        if(Array.isArray(children)){
                            node[nodeChildren] = children
                        }
                        node._tree_lazy_isLoaded = true
                        node._tree_lazy_loading = false
                        // 多选且父子联动情况下 同步勾选状态
                        if(props.multiple && !props.checkStrictly && node.checked==='checked'){
                            treeChangeField([node],'checked','checked')
                            updateTree()
                            updateSelected()
                            emitChange()
                        }
                        open()
                    })
                }
            }else{
                open()
            }
        }
        const hasChildren = (node:TreeNode)=>{
            if(props.lazy){
                // 加载后且无子节点
                if(node._tree_lazy_isLoaded){
                    return !!node[nodeChildren]?.length
                }else{
                    return node.hasOwnProperty(nodeChildren)
                }
            }else{
                return node[nodeChildren]?.length
            }
        }
        //两套点击事件处理方式
        const clickTypeOne = (e:Event,node:TreeNode,type:string)=>{
            if(node.disabled && !hasChildren(node))return
            if((node.uncheckable && hasChildren(node)) || ((node.hideCheckbox && props.multiple))){
                handleOpen(node)
                return
            }
            switch (type) {
                case 'content':
                    updateCurrentNode(node)
                    if(props.detachHoverAction && !props.lastStage){
                        let className = (e.target as HTMLElement)?.className
                        if(className.includes('m-tree-node__content') || className.includes('icon')){
                            return
                        }
                    }
                    if(!props.multiple){
                        if(props.lastStage && hasChildren(node)){
                            // node.open = !node.open
                            handleOpen(node)
                        }else{
                            if(node.disabled || props.readonly){
                                emitNodeClick(node)
                                return
                            }
                            selected.value.forEach((node:TreeNode)=>node.checked='uncheck')
                            selected.value.clear()
                            node.checked = 'checked'
                            selected.value.add(node)
                            if(props.isTreeSelect){
                                scrollToSelected(node)
                            }
                            emitChange(node)
                        }
                    }else{
                        if(props.lastStage){
                            if(hasChildren(node)){
                                handleOpen(node)
                            }else{
                                !node.disabled && !props.readonly && clickCheckbox(node,e)
                            }
                        }else{
                            !node.disabled && !props.readonly && clickCheckbox(node,e)
                        }
                    }
                    emitNodeClick(node)
                    break;
                case 'icon':
                    handleOpen(node)
                    break;
                default:
                    break;
            }
        }
        const clickTypeTwo = (e:Event,node:TreeNode,type:string)=>{
            if(node.disabled && !hasChildren(node))return
            switch (type) {
                case 'content':
                    updateCurrentNode(node)
                    if(props.detachHoverAction && !props.lastStage){
                        let className = (e.target as HTMLElement)?.className
                        if(className.includes('m-tree-node__content') || className.includes('icon')){
                            return
                        }
                    }
                    if(!props.multiple){
                        if(props.lastStage && hasChildren(node)){
                            // node.open = !node.open
                            handleOpen(node)
                        }else{
                            if(node.disabled || props.readonly){
                                emitNodeClick(node)
                                return
                            }
                            selected.value.forEach((node:TreeNode)=>node.checked='uncheck')
                            selected.value.clear()
                            node.checked = 'checked'
                            selected.value.add(node)
                            if(props.isTreeSelect){
                                scrollToSelected(node)
                            }
                            emitChange(node)
                        }
                    }else{
                        // if(props.lastStage){
                        //     handleOpen(node)
                        // }
                        handleOpen(node)
                    }
                    emitNodeClick(node)
                    break;
                //选中箭头
                case 'icon':
                    handleOpen(node)
                    break;
                default:
                    break;
            }
        }
        const clickItem=(e:Event,node:TreeNode,type:string)=>{
            props.detachCheckAction?clickTypeTwo(e,node,type):clickTypeOne(e,node,type)
        }
        const handleClickItem = (e:Event,node:TreeNode,type:string)=>{
            e.stopPropagation()
            // 节点点击前钩子函数
            if(props.beforeClick && typeof props.beforeClick ==='function'){
                props.beforeClick(node,currentNode.value,()=>{
                    clickItem(e,node,type)
                })
            }else{
                clickItem(e,node,type)
            }
        }


        //pre处理
        const pre = (str:string)=>{
            return `m-tree-node__${str}`
        };

        //节点class名处理
        const nodeClass = (node:TreeNode) =>{
            const iClassNames = _.cloneDeep(nodeClassNames.value)
            node.open && iClassNames.add('is-expanded')
            // node===currentNode.value && iClassNames.add('is-current')
            node.disabled && iClassNames.add('is-disabled')
            node.uncheckable && iClassNames.add('is-uncheckable')
            !props.widthAuto && iClassNames.add('isBlock')
            props.lastStage && node[nodeChildren]?.length && iClassNames.add('is-notlast')
            node.open && iClassNames.add('is-expanded')
            props.setNodeClass && iClassNames.add(props.setNodeClass(node))
            // 多选、仅末级节点可选、末级节点，调整距离左侧间距（复选框和父级节点文字对齐）
            props.multiple && props.lastStage && !(Array.isArray(node.children) && node.children.length) && iClassNames.add('multiple-last-node')
            return Array.from(iClassNames)
        }
        // 勾选当前节点
        const clickCheckbox = (node:TreeNode,e?:Event)=>{
            if(!(props.multiple && props.multipleHighlight && !props.checkHighlight)){
                updateCurrentNode(node)
            }
            //判断是否需要关联父子状态
            if(!props.checkStrictly){
                if(node.checked === 'checked') {
                    treeChangeField([node],'checked','uncheck')
                }else if(node.checked === 'notNull'){
                    if(allChecked(node)){
                        treeChangeField([node],'checked','uncheck')
                    }else{
                        treeChangeField([node],'checked','checked')
                    }
                }else{
                    treeChangeField([node],'checked','checked')
                }
                //关联父子关系时更新状态
                !props.lastStage && updateTree()
            }else{
                node.checked=node.checked==='checked'?'uncheck':'checked'
            }
            e?.stopPropagation()
            updateSelected()
            emitChange(node)
            // 树型搜索情况下 节点追加到集合中 方便回显
            if(props.searchAsTree && hasFilter.value){
                searchSelected.value.add(node)
            }
        }

        //虚拟列表数据处理
        const filterItems = computed(()=>nodeList.value.filter((i)=>i.visible))
        const { list, containerProps, wrapperProps, scrollTo } = useVirtualList(
            ref(filterItems),
            {
              itemHeight: props.itemHeight,
              overscan: 30,
            },
        )

        const virtualRef = templateRef<any>('virtualRef', null)




        // 关键字
        const keyword = computed(()=>{
            if(![undefined,'',null].includes(props.filterValue) && typeof props.filterValue ==='string'){
                return props.filterValue.trim()
            }
            return ''
        })
        // 是否存在搜索选项
        const hasFilter = computed(()=>{
            if((props.filterNodeMethod && typeof props.filterNodeMethod === 'function' && keyword.value.length>0) || keyword.value.length>0){
                return true
            }
            return false
        })
        // search列表数据处理
        // 1、搜索结果常规显示数据处理只命中单个节点
        const searchItems = computed(()=>nodeList.value.filter((i)=>{
            // if(!i.disabled){  //去除禁用不显示
                if(!hasFilter.value){
                    return true
                }
                if(typeof props.filterNodeMethod ==='function'){
                    return props.filterNodeMethod(i,nodeList.value,keyword.value)
                }else{
                    const Reg = new RegExp(escapeRegExp(keyword.value), 'gi')
                    return ![undefined,'',null].includes(i[nodeLabel]) && i[nodeLabel].search(Reg) !== -1
                }
            // }
        }))
        const searchVirtualData = useVirtualList(
            ref(searchItems),
            {
              itemHeight: props.itemHeight,
              overscan: 30,
            },
        )
        const searchListData = searchVirtualData.list
        const searchContainer = searchVirtualData.containerProps
        const searchWrapper = searchVirtualData.wrapperProps
        const searchScrollTo = searchVirtualData.scrollTo



        const searchTreeDataAll:Ref<TreeNode[]> = ref([])
        const searchTreeData = computed(()=>{
            return searchTreeDataAll.value.filter(i=>i.visible) || []
        })
        const searchTreeInfo = useVirtualList(
            ref(searchTreeData),
            {
              itemHeight: props.itemHeight,
              overscan: 30,
            },
        )
        const searchTreeShowData = searchTreeInfo.list
        const searchTreeContainer = searchTreeInfo.containerProps
        const searchTreeWrapper = searchTreeInfo.wrapperProps

        const searchRef = templateRef<any>('searchRef', null)
        const searchTreeRef = templateRef<any>('searchTreeRef', null)
        
        onMounted(() => {
            containerProps.ref.value = virtualRef.value?.boxRef
            searchContainer.ref.value = searchRef.value?.boxRef
            searchTreeContainer.ref.value = searchTreeRef.value?.boxRef
        })
        const deepFn = (IList:Array<TreeNode>,parentIsTarget:boolean)=>{
            let arr:Array<TreeNode> = []
            IList.forEach((node)=>{
                node._tree_search_parentIsTarget = parentIsTarget
                arr.push(node)
                if(node[nodeChildren]&&node[nodeChildren].length){
                    arr = [...arr,...deepFn(node[nodeChildren],parentIsTarget || node._tree_search_istarget)]
                }
            })
            return arr.filter(i=>i._tree_search_istarget || i._tree_search_istargetParent || i._tree_search_parentIsTarget )
        }
        const updateSearchList = ()=>{
            if(hasFilter.value && props.searchAsTree){
                nextTick(()=>{
                    let list = nodeList.value
                    list.forEach((i)=>{
                        // 当前节点是否命中
                        i._tree_search_istarget = false
                        // 当前节点子级是否有命中
                        i._tree_search_istargetParent = false
                        // 当前节点的icon展开状态
                        i._tree_search_isOpen = false
                        // 当前节点的父级是否是命中节点
                        i._tree_search_parentIsTarget = false
                        i.visible = true
                    })
                    list.forEach((i)=>{
                        if(i._tree_search_istarget || i._tree_search_istargetParent){
                            i._tree_search_isOpen = true
                            return
                        }
                        i._tree_search_istarget = false
                        if(!hasFilter.value){
                            return
                        }
                        if(typeof props.filterNodeMethod ==='function'){
                            if(props.filterNodeMethod(i,nodeList.value,keyword.value)){
                                i._tree_search_istarget = true
                            }
                        }else{
                            if(![undefined,'',null].includes(i[nodeLabel]) && i[nodeLabel].includes(keyword.value)){
                                i._tree_search_istarget = true
                            }
                        }
                        if(i._tree_search_istarget){
                            let parent = i.parent
                            while(parent){
                                parent._tree_search_istargetParent = true
                                parent._tree_search_isOpen = true
                                parent = parent.parent
                            }
                        }
                    })
                    // 只保留root节点即可
                    let arr = deepFn(list.filter(i=>i.lv===0),false)
                    arr.forEach(i=>{
                        if(i.parent && !i.parent._tree_search_isOpen){
                            i.visible = false
                        }
                    })
                    searchTreeDataAll.value = arr
                })
            }
        }
        watch(()=>[props.filterNodeMethod,props.filterValue,keyword.value],()=>{
            if(keyword.value==='' && props.searchAsTree){
                // 搜索清空时重置节点私有属性防止影响其他操作
                nodeList.value.forEach((i)=>{
                    i._tree_search_isOpen = props.defaultExpandAll || i.open || false
                    i.visible =i.parent? i.parent?.visible && i.parent?._tree_search_isOpen : true
                })
            }else{
                updateSearchList()
            }
        },{immediate:true,deep:true})
        // 2、搜索结果树结构展示
        // const searchTreeData = props.searchAsTree?computed(()=>{
        //     nodeList.value.forEach((i)=>{
        //         // 当前节点是否命中
        //         i._tree_search_istarget = false
        //         // 当前节点子级是否有命中
        //         i._tree_search_istargetParent = false
        //         // 当前节点的icon展开状态
        //         i._tree_search_isOpen = false
        //     })
        //     const list = nodeList.value
        //     list.forEach((i)=>{
        //         if(i._tree_search_istarget || i._tree_search_istargetParent){
        //             i._tree_search_isOpen = true
        //             return
        //         }
        //         i._tree_search_istarget = false
        //         // if(!i.disabled){
        //             if(!hasFilter.value){
        //                 return
        //             }
        //             if(typeof props.filterNodeMethod ==='function'){
        //                 if(props.filterNodeMethod(i,nodeList.value,keyword.value)){
        //                     i._tree_search_istarget = true
        //                 }
        //             }else{
        //                 if(![undefined,'',null].includes(i[nodeLabel]) && i[nodeLabel].includes(keyword.value)){
        //                     i._tree_search_istarget = true
        //                 }
        //             }
        //             if(i._tree_search_istarget){
        //                 let parent = i.parent
        //                 while(parent){
        //                     parent._tree_search_istargetParent = true
        //                     parent._tree_search_isOpen = true
        //                     parent = parent.parent
        //                 }
        //             }
        //         // }
        //     })
        //     // 只保留root节点即可
        //     return list.filter(k=>(k._tree_search_istarget || k._tree_search_istargetParent) && k.lv===0)
        // }):ref([])
        //节点定位滚动
        let itemRefs = ref({})
        const setItemRef = (el:HTMLElement,key:string|number) => {
            if (el) {
                itemRefs.value[key] = el
            }
        }

         //搜索状态获取显示label
         const searchLabel = (node:TreeNode)=>{
            let current = node
            const Reg = new RegExp(escapeRegExp(keyword.value), 'gi')
            let list = [node[nodeLabel].replace(Reg,`<span class="search-keyword">$&</span>`)]
            if((!props.checkStrictly || props.searchShowParentName) && !props.searchAsTree){
                while(current.parent){
                    list.unshift(current.parent[nodeLabel].replace(Reg,`<span class="search-keyword">$&</span>`))
                    current = current.parent
                }
            }

            return list.join('/')
        }
        //判断当前选中第一节点是否出现在视野中，否则滚动定位到当第一个选中项
        const scrollToSelected = (node?:TreeNode)=>{
            return new Promise((resolve,reject)=>{
                currentNode.value = null
                let firstNode = Array.from(selected.value).find(i=>{
                    // 第一个有效选中项(非lastStage情况下第一个节点;其余情况第一个叶节点)
                    return !props.lastStage || !i[nodeChildren]?.length
                })
                let current = node || firstNode
                if(!current){
                    return
                }
                let tempList:Array<TreeNode> = []
                while (current?.parent) {
                    current.parent.open = true
                    tempList = [...tempList,...current.parent[nodeChildren]]
                    current = current.parent
                }
                let maxHeight:number = props.isTreeSelect?props.maxScrollHeight:treeHeight
                if(props.virtual){
                    tempList.forEach((i)=>i.visible = true)
                    nextTick(()=>{
                        try {
                            let index = (list.value.find((k:UseVirtualListItem<TreeNode>)=>k.data===firstNode) as UseVirtualListItem<TreeNode>).index
                            if(index*props.itemHeight>maxHeight){
                                scrollTo(index)
                                resolve(index*props.itemHeight)
                            }
                        } catch (error) {
                            // 默认虚拟树是展示最多40个节点，如果已选项在40个节点之外则查找不到，不做滚动处理
                        }
                    })
                }else{
                    nextTick(()=>{
                        let top = itemRefs.value[(firstNode as TreeNode)[props.nodeKey]].offsetTop
                        if(top>maxHeight){
                            mTree.value.scrollTo(0,top)
                            resolve(top)
                        }
                    })
                }
            })

        }

        //全选操作
        const checkAll=(status?:boolean)=>{
            if(!props.multiple)return
            if(status!==undefined){
                treeChangeField(source.value,'checked',status?'checked':'uncheck')
            }else{
                if(nodeList.value.some(node=>node.checked==='uncheck' && !node.disabled && ((props.lastStage && (!node[nodeChildren] || node[nodeChildren].length===0) )|| !props.lastStage))){
                    treeChangeField(source.value,'checked','checked')
                }else{
                    treeChangeField(source.value,'checked','uncheck')
                }
            }
            updateSelected()
            emitChange()
        }
        const allowHighlight = (node:TreeNode)=>{
            if(props.highlightDisabled){
                return true
            }else if(node.disabled){
                return false
            }
            return true
        }
        const renderFn = () => {
            //icon 展开图标
            const icon = (node:TreeNode,field:string='open',parentIsTarget:boolean=false)=>{
                if(maxLv.value===0 && !props.lazy){
                    return null
                }
                // 懒加载相关代码
                let hasChildren=false;
                if(props.lazy && node.hasOwnProperty(nodeChildren) && (!node[nodeChildren]?.length && !node._tree_lazy_isLoaded)){
                    hasChildren = true
                }else{
                    hasChildren = hasFilter.value && props.searchAsTree?
                    ((parentIsTarget || !node.parent || node._tree_search_istarget)?node[nodeChildren]?.length:node[nodeChildren]?.filter((i:TreeNode)=>i._tree_search_istarget || i._tree_search_istargetParent).length)
                    :node[nodeChildren]?.length
                }
                return hasChildren?
                <span class={['icon icon-arrow',node[field]?'icon-open':'',node._tree_lazy_loading?'icon-loading':'']} onClick={(e)=>handleClickItem(e,node,'icon')}>
                    {
                        node._tree_lazy_loading?
                        <IconMeriComponentButtonGrey size={16} color="#626C78"></IconMeriComponentButtonGrey>
                        :
                        <IconMeriComponentArrowDown size={16} color="#8B949E"></IconMeriComponentArrowDown>
                    }

                </span>
                :<span class="icon"></span>
            }


            const label = (text:string)=><span class="label" v-ellipsis>{text}</span>
            //复选框
            const checkbox = (node:TreeNode)=>(
                //只有末级可选时过滤非末级节点
                !node.hideCheckbox && !props.readonly && props.multiple && ((props.lastStage && (!node[nodeChildren] || node[nodeChildren].length===0) )|| !props.lastStage)?<Checkbox class={pre('checkbox')} modelValue={(node.checked as State)} disabled={node.disabled} onClick={(status,e)=>clickCheckbox(node,e)}></Checkbox>:''
            )

            //节点样式处理
            const nodeStyle = (node:TreeNode,lv:number)=>{
                let style;
                if(lv===0){
                    style ={
                        'padding-left':'8px',
                    }
                }else{
                    style ={
                        // 'padding-left':lv*(props.indent+16)+8+'px',
                        'padding-left':lv*(props.indent)+8+'px',
                    }
                }

                return style
            }

            // 节点插槽
            const nodeSlot = (node:TreeNode)=>{
                if (slots.nodeSlot) {
                    return (
						<div class="nodeSlot" style={{ overflow: 'hidden' }}>
							{slots.nodeSlot(node)}
						</div>
					)
                }else{
                    return null
                }
            }

            // 前插槽
            const prefixSlot = (node:TreeNode)=>{
                if (slots.nodePrefix) {
                    return <div class="prefix">{slots.nodePrefix(node)}</div>
                }else{
                    return null
                }
            }
            // 后插槽
            const suffixSlot = (node:TreeNode)=>{
                if (slots.nodeSuffix) {
                    return <div class="suffix">{slots.nodeSuffix(node)}</div>
                }else{
                    return null
                }
            }

            // 行后插槽
            const rowSuffixSlot = (node:TreeNode)=>{
                if (slots.rowSuffix) {
                    return <div class="rowSuffix">{slots.rowSuffix(node)}</div>
                }else{
                    return null
                }
            }

            //展开收起处理
            const on = {
                onBeforeEnter(el:Element) {
                  if(el instanceof HTMLElement){
                    if (!el.dataset) (el as any).dataset = {}
                    el.dataset.oldPaddingTop = el.style.paddingTop
                    el.dataset.oldPaddingBottom = el.style.paddingBottom

                    el.style.maxHeight = '0'
                    el.style.paddingTop = '0'
                    el.style.paddingBottom = '0'
                  }
                },

                onEnter(el:Element) {
                  if(el instanceof HTMLElement){
                    el.dataset.oldOverflow = el.style.overflow
                    if (el.scrollHeight !== 0) {
                        el.style.maxHeight = `${el.scrollHeight}px`
                        el.style.paddingTop = el.dataset.oldPaddingTop as string
                        el.style.paddingBottom = el.dataset.oldPaddingBottom as string
                    } else {
                        el.style.maxHeight = '0'
                        el.style.paddingTop = el.dataset.oldPaddingTop as string
                        el.style.paddingBottom = el.dataset.oldPaddingBottom as string
                    }
                    el.style.overflow = 'hidden'
                  }

                },

                onAfterEnter(el:Element) {
                    if(el instanceof HTMLElement){
                        el.style.maxHeight = ''
                        el.style.overflow = el.dataset.oldOverflow as string
                    }

                },

                onBeforeLeave(el:Element) {
                    if(el instanceof HTMLElement){
                        if (!el.dataset) (el as any).dataset = {}
                        el.dataset.oldPaddingTop = el.style.paddingTop
                        el.dataset.oldPaddingBottom = el.style.paddingBottom
                        el.dataset.oldOverflow = el.style.overflow

                        el.style.maxHeight = `${el.scrollHeight}px`
                        el.style.overflow = 'hidden'
                    }

                },

                onLeave(el:Element) {
                    if(el instanceof HTMLElement){
                        if (el.scrollHeight !== 0) {
                            el.style.maxHeight = '0'
                            el.style.paddingTop = '0'
                            el.style.paddingBottom = '0'
                          }
                    }

                },

                onAfterLeave(el:Element) {
                    if(el instanceof HTMLElement){
                        el.style.maxHeight = ''
                        el.style.overflow = el.dataset.oldOverflow as string
                        el.style.paddingTop = el.dataset.oldPaddingTop as string
                        el.style.paddingBottom = el.dataset.oldPaddingBottom as string
                    }
                },
            }
            const nodeOn =(node:TreeNode)=> {
                return {
                    onMouseenter(e:MouseEvent){
                        emit('nodeEnter',e,node)
                    },
                    onMouseleave(e:MouseEvent){
                        emit('nodeLeave',e,node)
                    },
                }
            }

            //tree节点渲染


            const deepDom = (nodeList:Array<TreeNode>,lv:number) =>{
                return (
                    nodeList.map((node:TreeNode)=>{
                        const children = node[nodeChildren]
                        const open = children?.length
                        return (
                            <div class={nodeClass(node)} ref={(el)=>setItemRef(el as HTMLElement,node[props.nodeKey])} {...on}>
                                <div class={[pre('content'),(node.checked==='checked'&&!props.multiple) || (props.multiple && props.multipleHighlight && allowHighlight(node) && currentNode.value===node)?'is-selected':'',props.detachHoverAction && !props.lastStage?'detach-content':'default-content']} onClick={(e)=>handleClickItem(e,node,'content')} style={nodeStyle(node,lv)} {...nodeOn(node)}>
                                    {icon(node)}
                                    <div class="container">
                                       <div class="container-content">
                                            {checkbox(node)}
                                            {prefixSlot(node)}
                                            {slots.nodeSlot?nodeSlot(node):label(node[nodeLabel])}
                                            {suffixSlot(node)}
                                       </div>
                                        {rowSuffixSlot(node)}
                                    </div>
                                </div>
                                <Transition {...on} >
                                    {
                                        open && node.open?<div class={pre('children')}>
                                            {deepDom(children,lv+1)}
                                        </div>:null
                                    }
                                </Transition>
                            </div>

                        )
                    })
                )
            }
            // parentIsTarget 父节点是否被命中
            // const searchAsTreeDom = (nodeList:Array<TreeNode>,lv:number,parentIsTarget:boolean=false) =>{
            //     return (
            //         nodeList.map((node:TreeNode)=>{
            //             const children = node[nodeChildren]
            //             const open = children?.length
            //             return (node._tree_search_istarget || node._tree_search_istargetParent || parentIsTarget)?(
            //                 <div class={nodeClass(node)} ref={(el)=>setItemRef(el as HTMLElement,node[props.nodeKey])} {...on}>
            //                     <div class={[pre('content'),(node.checked==='checked'&&!props.multiple) || (props.multiple && props.multipleHighlight && allowHighlight(node) &&  currentNode.value===node)?'is-selected':'',props.detachHoverAction && !props.lastStage?'detach-content':'default-content']} onClick={(e)=>handleClickItem(e,node,'content')} style={nodeStyle(node,lv)} {...nodeOn(node)}>
            //                         {icon(node,'_tree_search_isOpen',parentIsTarget)}
            //                         <div class="container">
            //                            <div class="container-content">
            //                                 {checkbox(node)}
            //                                 {prefixSlot(node)}
            //                                 {slots.nodeSlot?nodeSlot(node):<span class="m-tree-node__label" v-html={searchLabel(node)}></span>}
            //                                 {suffixSlot(node)}
            //                            </div>
            //                             {rowSuffixSlot(node)}
            //                         </div>
            //                     </div>
            //                     <Transition {...on} >
            //                         {
            //                             open && node._tree_search_isOpen?<div class={pre('children')}>
            //                                 {searchAsTreeDom(children,lv+1,parentIsTarget || node._tree_search_istarget)}
            //                             </div>:null
            //                         }
            //                     </Transition>
            //                 </div>

            //             ):null
            //         })
            //     )
            // }

            const searchAsTreeDom = () =>{
                let height = treeHeight
                // 如果是树选择且树高度为0
                if(props.isTreeSelect && !treeHeight){
                    height = Math.min(308,searchTreeData.value.length*(props.itemHeight || 40))
                }
                const {ref, ...others} = searchTreeContainer
                const containerPropsCopy = ref.value ? {...others} : {}
                const wrapperPropsCopy = ref.value ? {...wrapperProps.value} : {}
                return <div {...containerPropsCopy} class="virtual-list-container" style={height>0?{height:`${height}px`}:{height:'100%'}}>
                    <div class={Array.from(classNames.value)} {...wrapperPropsCopy} style={{width:'auto',minWidth:'100%'}}>
                        {
                            searchTreeShowData.value.map((node:UseVirtualListItem<TreeNode>)=>{
                                let {data,index} = node
                                const option = {
                                    key:data.id+'_'+index,
                                    style:{
                                        height:`${props.itemHeight}px`
                                    }
                                }
                                return (
                                    <div class={nodeClass(data)} {...option}>
                                        <div class={[pre('content'),(data.checked==='checked'&&!props.multiple) || (props.multiple && props.multipleHighlight && allowHighlight(data) &&  currentNode.value===data)?'is-selected':'',props.detachHoverAction && !props.lastStage?'detach-content':'default-content']} onClick={(e)=>handleClickItem(e,data,'content')} style={nodeStyle(data,data.lv)} {...nodeOn(data)}>
                                            {icon(data,'_tree_search_isOpen',data._tree_search_istargetParent || data._tree_search_parentIsTarget)}
                                            <div class="container">
                                                <div class="container-content">
                                                    {checkbox(data)}
                                                    {prefixSlot(data)}
                                                    {slots.nodeSlot?nodeSlot(data):<span class="m-tree-node__label" v-html={searchLabel(data)}></span>}
                                                    {suffixSlot(data)}
                                                </div>
                                                {rowSuffixSlot(data)}
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </div>
            }

            //虚拟列表
            const virtualList = ():VNode =>{
                let height = treeHeight
                // 如果是树选择且树高度为0
                if(props.isTreeSelect && !treeHeight){
                    height = Math.min(308,list.value.length*(props.itemHeight || 40))
                }
                const {ref, ...others} = containerProps
                const containerPropsCopy = ref.value ? {...others} : {}
                const wrapperPropsCopy = ref.value ? {...wrapperProps.value} : {}
                // return <div {...containerProps} class="virtual-list-container" style={height>0?{height:`${height}px`}:{height:'100%'}}>
                //     <div class={Array.from(classNames.value)} {...wrapperProps.value}>
                //         {
                //             list.value.map((node:UseVirtualListItem<TreeNode>)=>{
                //                 let {data,index} = node
                //                 const children = data[nodeChildren]
                //                 const open = children?.length
                //                 const option = {
                //                     key:data.id+'_'+index,
                //                     style:{
                //                         height:`${props.itemHeight}px`
                //                     }
                //                 }
                //                 return (
                //                     <div class={nodeClass(data)} {...option}>
                //                         <div class={[pre('content'),(data.checked==='checked'&&!props.multiple) || (props.multiple && props.multipleHighlight && allowHighlight(data) && currentNode.value===data)?'is-selected':'',props.detachHoverAction && !props.lastStage?'detach-content':'default-content']} onClick={(e)=>handleClickItem(e,data,'content')} style={nodeStyle(data,data.lv)} {...nodeOn(data)}>
                //                             {icon(data)}
                //                             <div class="container">
                //                                 <div class="container-content">
                //                                     {checkbox(data)}
                //                                     {prefixSlot(data)}
                //                                     {slots.nodeSlot?nodeSlot(data):label(data[nodeLabel])}
                //                                     {suffixSlot(data)}

                //                                 </div>
                //                                 {rowSuffixSlot(data)}
                //                             </div>
                //                         </div>
                //                     </div>

                //                 )
                //             })
                //         }
                //     </div>
                // </div>
                return <m-scrollbar
                ref="virtualRef"
                {...containerPropsCopy}
                class="virtual-list-container" style={height>0?{height:`${height}px`}:{height:'100%'}}>
                    <div class={Array.from(classNames.value)} {...wrapperPropsCopy}>
                        {
                            list.value.map((node:UseVirtualListItem<TreeNode>)=>{
                                let {data,index} = node
                                const children = data[nodeChildren]
                                const open = children?.length
                                const option = {
                                    key:data.id+'_'+index,
                                    style:{
                                        height:`${props.itemHeight}px`
                                    }
                                }
                                return (
                                    <div class={nodeClass(data)} {...option}>
                                        <div class={[pre('content'),(data.checked==='checked'&&!props.multiple) || (props.multiple && props.multipleHighlight && allowHighlight(data) && currentNode.value===data)?'is-selected':'',props.detachHoverAction && !props.lastStage?'detach-content':'default-content']} onClick={(e)=>handleClickItem(e,data,'content')} style={nodeStyle(data,data.lv)} {...nodeOn(data)}>
                                            {icon(data)}
                                            <div class="container">
                                                <div class="container-content">
                                                    {checkbox(data)}
                                                    {prefixSlot(data)}
                                                    {slots.nodeSlot?nodeSlot(data):label(data[nodeLabel])}
                                                    {suffixSlot(data)}

                                                </div>
                                                {rowSuffixSlot(data)}
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </m-scrollbar>
            }



            //search列表
            const searchList = ():VNode =>{
                let height = treeHeight
                // 如果是树选择且树高度为0
                if(props.isTreeSelect && !treeHeight){
                    height = Math.min(308,searchItems.value.length*(props.itemHeight || 40))
                }
                if(slots.searchSlot){
                    return <>{slots.searchSlot(nodeList.value)}</>
                }
                const {ref, ...others} = searchContainer
                const searchContainerCopy = ref.value ? {...others} : {}
                const searchWrapperCopy = ref.value ? {...searchWrapper.value} : {}
                return <>{
                        props.searchAsTree?(searchTreeData.value.length>0?searchAsTreeDom():<div class="search-list-empty">暂无内容</div>)
                        :
                        <div {...searchContainerCopy} style={height>0?{height:`${height}px`}:{}} class="search-list">
                            {
                                searchListData.value.length>0?<div class={Array.from(classNames.value)} {...searchWrapperCopy} style={{width:'auto',minWidth:'100%'}}>
                                {
                                    searchListData.value.map((node:UseVirtualListItem<TreeNode>)=>{
                                        let {data,index} = node
                                        const children = data[nodeChildren]
                                        const option = {
                                            key:data.id+'_'+index,
                                            style:{
                                                height:`${props.itemHeight}px`
                                            }
                                        }
                                        return (
                                            <div class={nodeClass(data)} {...option}>
                                                <div class={[pre('content'),(data.checked==='checked'&&!props.multiple) || (props.multiple && props.multipleHighlight && allowHighlight(data) && currentNode.value===data)?'is-selected':'','default-content']} onClick={(e)=>handleClickItem(e,data,'content')} {...nodeOn(data)}>
                                                    <div class="container-content container-content-search">
                                                        {checkbox(data)}
                                                        {prefixSlot(data)}
                                                        {slots.nodeSlot?nodeSlot(data):<span class="m-tree-node__label" v-html={searchLabel(data)}></span>}
                                                        {suffixSlot(data)}
                                                    </div>
                                                    {rowSuffixSlot(data)}
                                                </div>
                                            </div>

                                        )
                                    })
                                }
                            </div>
                            :<div class="search-list-empty">暂无内容</div>
                            }
                        </div>
                    }
                </>
            }
            const treeStyle = props.virtual?{}:treeHeight>0?{height:`${treeHeight}px`}:{}
            return (
                <div class={["m-tree",props.isTreeSelect?'m-tree_select':'',props.widthAuto?'isMenuSize':'',props.readonly?'m-tree_readonly':'']} ref="mTree" style={{...treeStyle,...(props.widthAuto?{}:{display:'block'})}}>
                    {
                        nodeList.value.length>0?hasFilter.value?searchList():props.virtual?virtualList():deepDom(source.value,0)
                        :
                        <div class="m-tree-empty">暂无内容</div>
                    }
                </div>
            )
        }
        return {
            renderFn,
            scrollToSelected,
            checkAll,
            changeExpand
        }
    },
    render(){
        return this.renderFn()
    }
})
export default Tree;