import { PropType } from "vue";
import { Disabled } from "../../utils/types";
import { State } from '../../checkbox/src/CheckboxProps'
export type TreeNode = {
    id?:string|number,
    name?:string|number,
    open?:boolean,
    disabled?:boolean,
    checked?:string,
    visible?:boolean,
    children?:Array<TreeNode>,
    [key:string]:any
}
export type NodeProps = {
    label?:string,
    class?:string,
    children?:string,
}
export type selectItem = {
    id:string|number,
    label:string
}

const treeProps = {

    // 树形数据
    data: {
        type: Array as PropType<Array<TreeNode>>,
        default:()=>{
            return []
        }
    },
    // 节点唯一key
    nodeKey: {
        type: String as PropType<string>,
        default:'id'
    },
    // 是否多选
    multiple: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 只做展示禁止展开收起操作
    disabled: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 节点信息
    props:{
        type: Object as PropType<NodeProps>,
        default: ()=>{
            return {}
        }
    },
    // 默认展开全部
    defaultExpandAll:{
        type:Boolean as PropType<boolean>,
        default:false
    },
    // 延迟加载
    lazy:{
        type:Boolean as PropType<boolean>,
        default:false
    },
    // 是否返回半选状态的数据
    notNull:{
        type:Boolean as PropType<boolean>,
        default:true
    },
    // 在复选框的情况下是否严格的遵循父子不互相关联的做法
    checkStrictly:{
        type:Boolean as PropType<boolean>,
        default:true
    },
    //水平缩进长度
    indent:{
        type:Number as PropType<number>,
        default:14
    },
    //仅末级可选
    lastStage:{
        type:Boolean as PropType<boolean>,
        default:true
    },
    // 多选情况下是否返回父级节点信息
    returnParentNode:{
        type:Boolean as PropType<boolean>,
        default:true
    },
    // 节点高度，节点较多虚拟滚动时使用
    itemHeight:{
        type:Number as PropType<number>,
        default:40
    },
    // 是否开始虚拟列表
    virtual:{
        type:Boolean as PropType<boolean>,
        default:true
    },
    // 树过滤方法
    filterNodeMethod:{
        type:String as PropType<string>,
        default:''
    },
    // 节点事件类型
    nodeClickType:{
        type:Boolean as PropType<boolean>,
        default:false
    },
    // 父子关联状态下是否忽略禁用项计算
    ignoreDisabled:{
        type:Boolean as PropType<boolean>,
        default:false
    },
    height:{
        type:Number as PropType<number>,
        default:308
    },
    modelValue:{
        type:Array as PropType<selectIds[]>,
        default:[]
    }

} as const;


export default treeProps;