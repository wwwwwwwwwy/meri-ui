import { templateRef, useEventListener,useVirtualList,UseVirtualListItem,useElementSize,useTemplateRefsList  } from '@vueuse/core';
import { defineComponent, h, ref ,Transition,PropType,toRaw, Ref, VNode, computed,Fragment,watch, nextTick,reactive, ComponentPublicInstance,createApp, getCurrentInstance} from 'vue';
import { MIcon } from "../../components";
import treeProps, {selectIds, TreeNode} from "./TreeProps"
import '../styles/index.less'
import Checkbox from '../../checkbox/src/Checkbox';
import {State} from'../../checkbox/src/CheckboxProps'
import _, { isEqual } from 'lodash'
const Tree = defineComponent({
    name: "Tree",
    props: treeProps,
    emits: ["focus", "blur", "update:modelValue","change","currentNode"],
    setup(props, { slots, attrs, emit,expose }) {
        
        //获取容器高度赋值给虚拟列表
        const mTree = templateRef<HTMLElement>('mTree', null)
        const treeHeight = props.height || reactive(useElementSize(mTree)).height
        const classNames = ref(new Set(['m-tree']));
        let source:Array<TreeNode> = _.clone(props.data)

        //节点props字段处理
        const nodeLabel = props.props.label || 'name'
        const nodeChildren = props.props.children || 'children'
        const nodeClassNames = ref(new Set(['m-tree-node']));
        if(props.props.class){
            nodeClassNames.value.add(props.props.class)
        }
        //当前高亮节点
        const currentNode:TreeNode = ref(null)

        //当前选中节点
        const selectNode:Ref<Set<TreeNode>> = ref(new Set())

        //将树扁平化转为一维数组，解决虚拟列表问题
        const flatten = (list:Array<TreeNode>,lv:number,parent:TreeNode|null)=>{
            let arr:Array<TreeNode> = []
            list.forEach((node)=>{
                node.lv = lv
                node.visible = props.defaultExpandAll || lv===0
                node.parent = parent
                arr.push(node)
                if(node[nodeChildren]&&node[nodeChildren].length){
                    arr = [...arr,...flatten(node[nodeChildren],lv+1,node)]
                }
            })
            return arr
        }
        let nodeList = computed(()=>flatten(source,0,null)).value
        watch(()=>props.data,()=>{
            source = _.clone(props.data)
        })
        watch(()=>props.modelValue,(newVal,oldVal)=>{
            if(!isEqual(newVal,oldVal)){
                let tempIds:selectIds[] = []
                nodeList.forEach((node:TreeNode)=>{
                    node.checked='uncheck'
                })
                props.modelValue.forEach((id)=>{
                    if(tempIds.includes(id))return
                    let target = nodeList.find((node:TreeNode)=>node[props.nodeKey]===id) as TreeNode
                    target.checked = 'checked'
                    // if(target){
                    //     tempIds =  [...tempIds,...treeChangeField([target],'checked','checked')]
                    // }
                })
                if(!props.checkStrictly){
                    updateTree()
                }
                updateSelected()
                emitChange()
            }
        })


        //是否全部展开树,lazy时不可用
        const treeChangeField = (list:Array<TreeNode>=[],field:string,value:any,ignoreDisabled:boolean = false,once:boolean=false) =>{
            let ids:selectIds[] = []
            list.map((node)=>{
                //忽略禁用项
                ids.push(node[props.nodeKey])
                if(!(node.disabled && ignoreDisabled)){
                    node[field] = value
                }
                if(!once && node[nodeChildren] && node[nodeChildren].length){
                    ids = [...ids,...treeChangeField(node[nodeChildren],field,value,ignoreDisabled)] 
                }
            })
            return ids
        }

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

        //全部展开菜单
        if ( props.defaultExpandAll && !props.lazy){
            treeChangeField(source,'open',true)
        }

        //是否禁用树操作，禁用后只做展示
        if (props.disabled) classNames.value.add("disabled");

        // 获取焦点事件
        useEventListener(mTree, 'focus', (e) => {
            classNames.value.add("focus");
            emit("focus", e)
        })
        // 失去焦点事件
        useEventListener(mTree, 'blur', (e) => {
            classNames.value.delete("focus");
            emit("blur", e)
        })
        // active
        useEventListener(mTree, 'active', (e) => {
            classNames.value.delete("active");
        })
        //触发change事件
        const emitChange = ()=>{
            let selected = Array.from(toRaw(selectNode.value))
            selected = props.checkStrictly?selected:props.returnParentNode?selected:selected.filter((node:TreeNode)=>!node[nodeChildren] || node[nodeChildren].length<1)
            emit("change", selected)
            emit("update:modelValue",selected.map((node)=>node[props.nodeKey]))
        }

        //节点点击事件
        //更新当前节点信息
        const updateCurrentNode = (node:TreeNode)=>{
            currentNode.value = node
            emit('currentNode',node)
        }
        //两套点击事件处理方式
        const clickTypeOne = (e:Event,node:TreeNode,type:string)=>{
            e.stopPropagation()
            if(node.disabled && !node[nodeChildren]?.length)return
            switch (type) {
                case 'content':
                    if(!props.multiple){
                        if(props.lastStage && node[nodeChildren]?.length){
                            node.open = !node.open
                        }else{
                            if(node.disabled)return
                            selectNode.value.forEach((node:TreeNode)=>node.checked='uncheck')
                            selectNode.value.clear()
                            node.checked = 'checked'
                            selectNode.value.add(node)
                            emitChange()
                        }
                    }else{
                        if(props.lastStage){
                            if(node[nodeChildren]?.length){
                                node.open = !node.open
                            }else{
                                !node.disabled && clickCheckbox(node,e)
                            }
                        }else{
                            !node.disabled && clickCheckbox(node,e)
                        }
                    }
                    break;
                case 'icon':
                    if(node[nodeChildren]?.length){
                        node.open = !node.open
                        
                    }
                    break;
                default:
                    break;
            }
            updateCurrentNode(node)
        }
        const clickTypeTwo = (e:Event,node:TreeNode,type:string)=>{
            e.stopPropagation()
            if(node.disabled && !node[nodeChildren]?.length)return
            switch (type) {
                case 'content':
                    if(!props.multiple){
                        if(props.lastStage && node[nodeChildren]?.length){
                            node.open = !node.open
                        }else{
                            if(node.disabled)return
                            selectNode.value.forEach((node:TreeNode)=>node.checked='uncheck')
                            selectNode.value.clear()
                            node.checked = 'checked'
                            selectNode.value.add(node)
                            emitChange()
                        }
                    }else{
                        if(props.lastStage){
                            if(node[nodeChildren]?.length){
                                node.open = !node.open
                                if(node.open){
                                    treeChangeField(node[nodeChildren],'visible',true,false,true)
                                }else{
                                    treeChangeField(node[nodeChildren],'visible',false,false,false)
                                    treeChangeField(node[nodeChildren],'open',false,false,false)
                                }
                            }
                        }
                    }
                    break;
                case 'icon':
                    if(node[nodeChildren]?.length){
                        node.open = !node.open
                        if(node.open){
                            treeChangeField(node[nodeChildren],'visible',true,false,true)
                        }else{
                            treeChangeField(node[nodeChildren],'visible',false,false,false)
                            treeChangeField(node[nodeChildren],'open',false,false,false)
                        }
                    }
                    break;
                default:
                    break;
            }
            updateCurrentNode(node)
        }
        const handleClickItem = props.nodeClickType?clickTypeOne:clickTypeTwo

        //pre处理
        const pre = (str:string)=>{
            return `m-tree-node__${str} ${str}`
        };

        //节点class名处理
        const nodeClass = (node:TreeNode) =>{
            const iClassNames = _.cloneDeep(nodeClassNames.value)
            node.open && iClassNames.add('is-expanded')
            node===currentNode.value && iClassNames.add('is-current')
            node.disabled && iClassNames.add('is-disabled')
            return Array.from(iClassNames)
        }

        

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
                            if(i.checked ==='notNull' || (i.disabled && i.childrenCheck==='notNull')){
                                num=-1
                                return true
                            }else if(i.checked === 'checked' ||(i.disabled && i.childrenCheck==='checked')){
                                num++
                            }
                        })
                        let list = props.ignoreDisabled?children.filter(k=>!k.disabled || (k.disabled && k.childrenCheck)):children
                        if(num===0){
                            item.disabled?item.childrenCheck='uncheck':item.checked = 'uncheck'
                        }else if(num<0 || num!==list.length){
                            item.disabled?item.childrenCheck='notNull':item.checked = 'notNull'
                        }else{
                            item.disabled?item.childrenCheck='checked':item.checked = 'checked'
                        }
                    }
                }
            }
            findTarget(source)
        }

        // 更新选中节点信息
        const updateSelected = ()=>{
            selectNode.value.clear()
            const changeSelected = (list:Array<TreeNode>)=>{
                list.forEach((node:TreeNode)=>{
                    if(node.checked==='checked' || (node.checked==='notNull' && props.notNull)){
                        if(!(props.lastStage && node[nodeChildren]?.length) || !node.disabled){
                            selectNode.value.add(node)
                        }
                    }
                    if(node[nodeChildren] && node[nodeChildren].length){
                        changeSelected(node[nodeChildren])
                    }
                })
            }
            changeSelected(source)
        }

        // 勾选当前节点
        const clickCheckbox = (node:TreeNode,e?:Event)=>{
            //判断是否需要关联父子状态
            if(!props.checkStrictly){
                if(node.checked === 'checked') {
                    treeChangeField([node],'checked','uncheck',true)
                }else if(node.checked === 'notNull'){
                    if(allChecked(node)){
                        treeChangeField([node],'checked','uncheck',true)
                    }else{
                        treeChangeField([node],'checked','checked',true)
                    }
                }else{
                    treeChangeField([node],'checked','checked',true)
                }
                //关联父子关系时更新状态
                updateTree()
            }else{
                node.checked=node.checked==='checked'?'uncheck':'checked'
            }
            e?.stopPropagation()
            updateSelected()
            emitChange()
        }

        //虚拟列表数据处理
        const filterItems = computed(()=>nodeList.filter((i)=>i.visible))
        const { list, containerProps, wrapperProps, scrollTo } = useVirtualList(
            ref(filterItems),
            {
              itemHeight: props.itemHeight,
              overscan: 10,
            },
        )

        //search列表数据处理
        const searchItems = computed(()=>nodeList.filter((i)=>i.visible && !i.disabled && i[nodeLabel].includes(props.filterNodeMethod)))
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



        //节点定位滚动
        let itemRefs = ref({})
        const setItemRef = (el:HTMLElement,key:string|number) => {
            if (el) {
                itemRefs.value[key] = el
            }
        }
        const scrollToSelected = (node:TreeNode)=>{
            let firstNode = Array.from(selectNode.value).find(i=>!i[nodeChildren]?.length)
            let current = node || firstNode
            let tempList:Array<TreeNode> = []
            while (current?.parent) {
                current.parent.open = true
                tempList = [...tempList,...current.parent[nodeChildren]]
                current = current.parent
            }
            if(props.virtual){
                tempList.forEach((i)=>i.visible = true)
                nextTick(()=>{
                    let index = (list.value.find(k=>k.data===firstNode) as UseVirtualListItem<TreeNode>).index
                    scrollTo(index)
                })
            }else{
                nextTick(()=>{
                    let top = itemRefs.value[(firstNode as TreeNode)[props.nodeKey]].offsetTop
                    mTree.value.scrollTop = top
                })
            }
            
        }
         //搜索状态获取显示label
         const searchLabel = (node:TreeNode,keyword?:string)=>{
            console.log(99999)
            let current = node
            let hasKeyword = !keyword===undefined
            let list = [hasKeyword?node[nodeLabel].replace(keyword,`<span class="search-keyword">${keyword}</span>`):node[nodeLabel]]
            if(!props.checkStrictly){
                while(current.parent){
                    list.unshift(hasKeyword?current.parent[nodeLabel].replace(keyword,`<span class="search-keyword">${keyword}</span>`):current.parent[nodeLabel])
                    current = current.parent
                }
            }
            
            return list.join('/')
        }
        
        
        const renderFn = () => {
            
            //icon 展开图标
            const icon = (node:TreeNode)=>(
                node[nodeChildren]?.length?
                <span class={['icon icon-arrow',node.open?'icon-open':'']} onClick={(e)=>handleClickItem(e,node,'icon')}>
                    <svg  width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M5.42599 6.11135C5.18606 6.40056 4.74237 6.40056 4.50244 6.11135L0.802128 1.65106C0.477718 1.26003 0.755818 0.667968 1.2639 0.667968L8.66453 0.667968C9.17261 0.667968 9.45071 1.26003 9.12631 1.65106L5.42599 6.11135Z" fill="#8B949E"/>
                    </svg>
                </span>
                :<span class="icon"></span>
            )
            //复选框
            const checkbox = (node:TreeNode)=>(
                //只有末级可选时过滤非末级节点
                props.multiple && ((props.lastStage && (!node[nodeChildren] || node[nodeChildren].length===0) )|| !props.lastStage)?<Checkbox class={pre('checkbox')} modelValue={(node.checked as State)} disabled={node.disabled} onClick={(status,e)=>clickCheckbox(node,e)}></Checkbox>:''
            )

            //节点样式处理
            const nodeStyle = (node:TreeNode,lv:number)=>{
                let style ={
                    'padding-left':lv*(props.indent+9)+'px',
                }
                return style
            }

            // 前插槽
            const prefixSlot = (node:TreeNode)=>{
                if (slots.prefix) {
                    return <div class="prefix">{slots.prefix(node)}</div>
                }else{
                    return null
                }
            }
            // 后插槽
            const suffixSlot = (node:TreeNode)=>{
                if (slots.suffix) {
                    return <div class="suffix">{slots.suffix(node)}</div>
                }else{
                    return null
                }
            }

            // 行后插槽
            const rowfixSlot = (node:TreeNode)=>{
                if (slots.rowfix) {
                    return <div class="rowfix">{slots.rowfix(node)}</div>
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


            //tree节点渲染
            
            
            const deepDom = (nodeList:Array<TreeNode>,lv:number) =>{
                return (
                    nodeList.map((node:TreeNode)=>{
                        const children = node[nodeChildren]
                        const open = children?.length
                        const label= node[nodeLabel]
                        return (
                            <div class={nodeClass(node)} ref={(el)=>setItemRef(el as HTMLElement,node[props.nodeKey])}>
                                <div class={[pre('content'),node.checked==='checked'&&!props.multiple?'is-selected':'']} onClick={(e)=>handleClickItem(e,node,'content')} style={nodeStyle(node,lv)}>
                                    {icon(node)}
                                    {checkbox(node)}
                                    {prefixSlot(node)}
                                    {label}
                                    {suffixSlot(node)}
                                    {rowfixSlot(node)}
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

            
            //虚拟列表
            const virtualList = ():VNode =>{
                return <div {...containerProps} class="virtual-list-container" style={{height:`${treeHeight}px`}}>
                    <div class={Array.from(classNames.value)} {...wrapperProps.value}>
                        {
                            list.value.map((node:UseVirtualListItem<TreeNode>)=>{
                                let {data,index} = node
                                const children = data[nodeChildren]
                                const open = children?.length
                                const label= data[nodeLabel]
                                const option = {
                                    key:data.id,
                                    style:{
                                        height:`${props.itemHeight}px`
                                    }
                                }
                                return (
                                    <div class={nodeClass(data)} {...option}>
                                        <div class={[pre('content'),data.checked==='checked'&&!props.multiple?'is-selected':'']} onClick={(e)=>handleClickItem(e,data,'content')} style={nodeStyle(data,data.lv)}>
                                            {icon(data)}
                                            {checkbox(data)}
                                            {prefixSlot(data)}
                                            {label}
                                            {suffixSlot(data)}
                                            {rowfixSlot(data)}
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </div>
            }

           

            //search列表
            const searchList = ():VNode =>{
                return <div {...searchContainer} style={{height:`${treeHeight}px`}}>
                    <div class={Array.from(classNames.value)} {...searchWrapper.value}>
                        {
                            searchListData.value.map((node:UseVirtualListItem<TreeNode>)=>{
                                let {data,index} = node
                                const children = data[nodeChildren]
                                const option = {
                                    key:data.id,
                                    style:{
                                        height:`${props.itemHeight}px`
                                    }
                                }
                                return (
                                    props.lastStage && children?.length?
                                    null:
                                    <div class={nodeClass(data)} {...option}>
                                        <div class={[pre('content'),data.checked==='checked'&&!props.multiple?'is-selected':'']} onClick={(e)=>handleClickItem(e,data,'content')}>
                                            {checkbox(data)}
                                            {prefixSlot(data)}
                                            <span v-html={searchLabel(data,props.filterNodeMethod)}></span>
                                            {suffixSlot(data)}
                                            {rowfixSlot(data)}
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </div>
            }
            return (
                <div class="m-tree" ref="mTree">
                    {
                        props.filterNodeMethod?searchList():props.virtual?virtualList():deepDom(source,0)
                    }
                </div>
            )
        }
        return {
            renderFn,
            scrollToSelected
            
        }
    },
    render(){
        return this.renderFn()
    }
})
export default Tree;