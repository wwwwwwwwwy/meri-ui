import {PropType, Ref} from 'vue'
import {Flow} from '../../utils/types'
import {Disabled, Item} from '../../utils/types'
import type {ItemType} from './token'
import type {NodeProps} from '../../treeSelect/src/TreeSelectProps'
type DoneFn = (cancel?: boolean) => void
export type BeforeClickItemFn = (el: ItemType, done: DoneFn) => void
export type BeforeConfirmFn = (ids: string[] | number[], done: DoneFn) => void
export const SizeStrategy: Record<string, number> = {
    min: 96,
    small: 185,
    medium: 240,
    large: 408,
    max: 680
}
/* 下拉框的属性 */
export const selectProps = {
    // 当前下拉框的值
    modelValue: {
        type: [String, Number, Array] as PropType<string | number | (string | number)[]>,
        default: ''
    },
    // 下拉选项值key
    valueKey: {
        type: String as PropType<string>,
        default: 'id'
    },
    // 下拉选项label key
    labelKey: {
        type: String as PropType<string>,
        default: 'name'
    },

    // 下拉选项值
    options: {
        type: Array as PropType<ItemType[] | undefined>,
        default: undefined
    },
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    prefix: {
        type: String as PropType<string>,
        default: ''
    },
    // 是否可以清空选项
    clearable: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 可搜索
    searchable: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 下拉框中添加搜索框, 此属性与searchable属性只能选一个, 如果两个都设为true, 则此选项生效
    panelSearchable: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 下拉框中搜索框的placeholder属性, panelSearchable为true时才可设置此属性
    panelSearchPlaceholder: {
        type: String as PropType<string | undefined>,
        default: undefined
    },
    // 确认后自动清除搜索结果
    autoClearSearch: {
        type: Boolean as PropType<boolean>,
        default: true
    },
    // 是否多选
    multiple: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 当多选时, 是否需要确定取消按钮
    hasConfirm: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 是否多选 0 就是不限制
    multipleLimit: {
        type: Number as PropType<number>,
        default: 0
    },
    // 	多选时候的显示模式
    mode: {
        type: String as PropType<'multiple' | 'tags'>,
        default: 'tags'
    },
    // placeholder
    placeholder: {
        type: String as PropType<string>,
        default: ''
    },
    // placeholder颜色
    placeholderColor: {
        type: String as PropType<string>,
        default: 'var(--gray-400)'
    },
    // 尺寸选择
    size: {
        type: [String, Number] as PropType<number | 'small' | 'medium' | 'large' | 'auto'>,
        default: 'medium'
    },
    // 该属性需配合size='auto'属性使用
    maxWidth: {
        type: Number as PropType<number>,
        default: 360
    },
    // 尺寸选择
    menuSize: {
        type: [String, Number] as PropType<number | 'min' | 'small' | 'medium' | 'large' | 'max' | 'auto'>,
        default: "auto"
    },

    // 自定义下拉菜单可滚动区域的最大高度
    maxScrollHeight: {
        type: Number as PropType<number | undefined>,
        default: undefined
    },
    // 最多显示多少个 tag 剩余的显示+n
    maxTagCount: {
        type: Number as PropType<number>,
        default: 0
    },
    // 最大显示的 tag 文本长度
    maxTagTextLength: {
        type: Number as PropType<number>,
        default: 0
    },
    // 最大tag宽度, 设置此属性时, maxTagTextLength属性失效
    maxTagWidth: {
        type: Number as PropType<number>,
        default: 78
    },
    // 下拉框弹出方向
    placement: {
        type: String as PropType<Flow>,
        default: "bottom-start"
    },
    // 下拉框弹出方向仅控制左右对齐
    level: {
        type: String as PropType<'Left' | 'Right'>,
        default: undefined
    },
    // 是否开启虚拟滚动
    virtual: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 单节点高度，虚拟滚动时使用，默认40
    itemHeight: {
        type: Number as PropType<number>,
        default: 40
    },
    // 是否显示空插槽 此处可以自定义是否显示
    isShowEmpty: {
        type: Boolean as PropType<boolean | undefined>,
        default: undefined
    },
    // 设置下拉弹窗的z-index属性
    zIndex: {
        type: Number as PropType<number | undefined>,
        default: undefined
    },
    // 树下拉选组件专用的一些特性
    isTree: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 下拉弹框className
    popoverClass: {
        type: String as PropType<string>,
        default: ''
    },
    // 无边框模式
    noborder: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 下拉菜单渲染到指定元素的id, 默认渲染到body里
    teleport: {
        type: [String, Object] as PropType<string | Ref<HTMLElement>>,
        default: ''
    },
    // 点击选项触发事件,可以拦截点击事件
    beforeClickItem: {
        type: Function as PropType<BeforeClickItemFn>
    },
    beforeConfirm: {
        type: Function as PropType<BeforeConfirmFn>
    },
    tipsTagHandleName: Function,
    // popover相关属性
    popoverAttrs: {
        type: Object,
        default: () => ({})
    },
    clickOutSideIgnore: {
        type: [String, Object] as PropType<string | Ref<HTMLElement> | HTMLElement>,
        default: ''
    },
    // 确认按钮禁用
    confirmBtnDisabled: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    hasCheckAll: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    treeSelectCache:{
        type: Array as PropType<ItemType[] | undefined>,
        default: undefined
    },
    maxMenuWidth:{
        type: Number as PropType<number>,
        default: SizeStrategy.max
    },
    searchAsTree:{
        type: Boolean as PropType<boolean>,
        default: false
    },
    checkStrictly:{
        type: Boolean as PropType<boolean>,
        default: false
    },
    props:{
        type: Object as PropType<NodeProps>,
        default: ()=>{
            return {}
        }
    },
} as const

/* 下拉框的插槽 */
export const selectSlots = [
    // 自定义前置标题
    'prefix',
    // 自定义的选择框后缀图标
    'suffixIcon',
    // 自定义的多选框清除图标
    'clearIcon',
    // 自定义触发器
    'trigger',
    // 当下拉列表为空时显示的内容
    'empty',
    // 下拉框的header
    'panelHeader',
    // 下拉框的footer
    'panelFooter',
    // 自定义下拉框内容
    'default'
]

/* 下拉框触发的事件 */
export const selectEmits = [
    'update:modelValue',
    // 文本框值变化时回调	function (value: string)
    'search',
    // 选中 option，或 input 的 value 变化（combobox 模式下）时，调用此函数	function (value, option: Option/ Array<Option>)
    'change',
    // tag移除事件, 返回被移除的Item对象
    'remove',
    // 清空事件
    'clear',
    // 失去焦点的时回调
    'blur',
    // 获得焦点时回调	function
    'focus',
    // 点击确定事件 function (value: string[])
    'confirm',
    // 点击取消事件 function (value: string[])
    'cancel',
    // 带确定按钮的多选组件，选中/取消选中时触发
    'hasConfirmChekedChange',
    // 更新treeSelectCache时触发
    'updateTreeSelectData'
]


export default selectProps
