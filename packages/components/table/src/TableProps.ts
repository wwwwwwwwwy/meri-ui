import { PropType } from 'vue'
import { Size } from '../../utils/types';

// 横向方向
export type Align = 'left' | 'right' | 'center';

// 矩形样式
export type Rect = {
    // 对其方式
    align?: Align;
    // 超过宽度将自动省略。设置为 true 时，showTitle 默认为 true
    ellipsis?: boolean;
    // 列宽度
    width?: string | number;
    // 拖动列最小宽度，会受到表格自动调整分配宽度影响
    minWidth?: number;
    // 拖动列最大宽度，会受到表格自动调整分配宽度影响
    maxWidth?: number;
}

// 列
export type Column = {
    // 列头显示文字
    title: string;
    // 列数据在数据项中对应的路径，支持通过数组查询嵌套路径
    dataIndex: string | string[];
    // 是否的进行排序
    sortOder?: boolean;
    // 默认排序顺序
    defaultSortOrder?: 'ascend' | 'descend';
    // 列是否固定，可选 true(等效于 left) 'left' 'right'
    fixed?: boolean | string;
    // Vue 需要的 key，如果已经设置了唯一的 dataIndex，可以忽略这个属性
    key?: string;
    // 是否可拖动调整宽度，此时 width 必须是 number 类型, 仅支持叶子结点
    resizable?: boolean;
    // 子集
    children?: Column[]
} & Rect;

/**
 * 可以设置对应的列展示
 */
export const setting = {
    type: Boolean as PropType<boolean>,
    default: false
}

/**
 * 表格允许复选
 */
export const checkbox = {
    type: Boolean as PropType<boolean>,
    default: false
}

export const columns = {
    type: Array as PropType<Column[]>,
    default: []
} as const;

// 默认传入的数据源
export const dataSource = {
    type: Array as PropType<any[]>,
    default: []
}

// 每个单元格
export type Cell = {
    // 文字信息
    text: string,
} & Rect;

// 单元格
export const cell = {
    type: Object as PropType<Cell>,
}

// 每一行
export type Row = {
    // 当前行的单元行集合
    cells: Cell[],
    // 子行
    children: Row[],
    // 当前行信息
    obj: any
}

// 默认一个分组的数据
export const row = {
    type: Object as PropType<Row>,
    default: null
}

// 表格大小
export const size = {
    type: String as PropType<Size>,
    default: Size.medium
}

export default {
    checkbox,
    setting,
    columns,
    dataSource,
    size
}