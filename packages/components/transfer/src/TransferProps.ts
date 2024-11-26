import {PropType} from 'vue';

export type Item = {
    id?: string | number;
    name?: string;
    checked?: boolean | string,
    disabled?: boolean;
}

export type TreeNode = {
    id?: string | number,
    name?: string | number,
    open?: boolean,
    disabled?: boolean,
    checked?: string,
    visible?: boolean,
    children?: Array<TreeNode>,
    parent?: TreeNode | null
    [key: string]: any
}

export type selectIds = string | number;

const transfer = {
    // 绑定值
    modelValue: {
        type: Array,
        default: () => []
    },
    // tree数据
    data: {
        type: Array as PropType<Array<TreeNode>>,
        default: () => []
    },
    // 搜索框占位符
    placeholderSearch: {
        type: String as PropType<string>,
        default: '请输入'
    },
    // 是否返回半选状态父对象数据
    returnParentNode: {
        type: Boolean as PropType<boolean>,
        default: true
    },
    //  是否返回半选状态
    notNull: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 上下级联动
    linkage: {
        type: Boolean as PropType<boolean>,
        default: true
    },
    // 只能选择末级
    lastStage: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 显示完整路径
    showAllLevels: {
        type: Boolean,
        default: true
    },
    // 右侧选中列表开启虚拟滚动
    virtual: {
        type: Boolean,
        default: false
    },
    // 右侧选中项，是否同步跟随左侧树数据变化，默认为true（左侧树有筛选插槽时，需要设置为false，否则右侧选中结果会同步更新）
    leftAndRightLinkage: {
        type: Boolean,
        default: true
    },


} as const

export default transfer;
