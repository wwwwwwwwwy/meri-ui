import { CSSProperties } from "vue";
import { get } from "lodash"
import { Column, Fixed, Rect, Row } from "./TableProps";
import { Size } from '../../utils/types';
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";

// 默认文字朝向
export const DefaultAlign = "left";


/**
 * 根据传入的配置返回文字的样式
 * @param rect 矩形配置信息
 */
export const GetStyleOfRect = (rect: Rect) => {
    // 获取矩形配置
    const { width, minWidth, maxWidth, align, ellipsis, flex } = rect;

    const style: CSSProperties = {
        textAlign: align || DefaultAlign,
        width: width ? `${width}px` : void 0,
        minWidth: minWidth ? `${minWidth}px` : void 0,
        maxWidth: maxWidth ? `${maxWidth}px` : void 0,
        flex
    };

    // 如果文字需要超出...
    if (ellipsis) {
        style.whiteSpace = "nowrap";
        style.overflow = "hidden";
        style.textOverflow = "ellipsis";
    }

    return style;
}

/**
 * 将树形表头扁平处理
 * @param columns 树形表头
 */
export const ColumnsTree2List = (columns: Column[]) => {
    // 获取最低级的列信息
    const cols: Column[] = [];

    // 递归获取信息
    function deep(item: Column) {

        cols.push(item);

        if (Array.isArray(item.children) && item.children.length) {
            item.children.forEach(deep);
        }
    };

    columns.forEach(deep);

    return cols;
}

/**
 * 递归获取最末级的树形表头
 * @param columns 树形表头
 * @returns 
 */
export const GetLastLevelColumns = (columns: Column[]) => {
    // 获取最低级的列信息
    const cols: Column[] = [];

    // 递归获取最末级节点
    function deep(item: Column) {

        if (Array.isArray(item.children) && item.children.length) {
            item.children.forEach(deep);
        } else {
            cols.push(item);
        }
    };

    columns.forEach(deep);

    return cols;
}

/**
 * 将每行数据转换成为符合表格的行数据
 * @param columns 当前表头
 * @param data 当前数据
 * @param checkeds 已经选中的列
 */
export const DataSrouceItem2Row = (columns: Column[], data: any, checkeds: string[] = []) => {

    // 获取最低级的列信息
    const cols = GetLastLevelColumns(columns);

    /**
     * 递归获取所有的行信息 
     * @param cols 列信息
     * @param data 单行信息
     */
    function deepRow(cols: Column[], data: any) {
        // 创建单行的对象
        let row: Row = {
            // 当前行ID
            id: "",
            // 当前行的单元格
            // cells: [],
            // 当前的子行
            children: [],
            // 当前对象信息
            // obj: null,
            // 当前行是否已经被选中
            checked: checkeds.includes(data.id) ? CheckboxState.checked : CheckboxState.uncheck
        }

        // 保存对应得行的ID
        row.id = data.id;

        // 循环表头的列获取每行的列信息
        for (const item of cols) {

            const key = Array.isArray(item.dataIndex) ? item.dataIndex.join(".") : item.dataIndex;

            const cell = {
                text: get(data, key),
                // 绑定列中的信息
                // ...item
            }

            // 保存当前行的列信息
            // row.cells.push(cell);
            // 保存当前行的对象信息
            row.obj = data;
            // 如果还有子行
            if (Array.isArray(data.children)) {

                row.children = data.children.map((item: any) => {
                    return deepRow(cols, item);
                })
            }
        }

        return row;
    }

    return deepRow(cols, data);
}
/**
 * 通过Size 获取vars 变量
 * @param size 
 */
export const GetStyleVarsBySize = (size: Size = Size.medium) => {

    const vars = {};

    if (size === Size.medium) {
        vars['--line-height'] = "38px";
    } else {
        vars['--line-height'] = "28px";
    }

    return vars;
}

/**
 * 计算相关文字的宽度方法
 * @param {*} text 需要计算的文字长度
 * @param {*} fontSize 字号
 * @param {*} fontWeight 字体加粗
 * @param {*} fontFamily 字体
 * @returns 
 */
export const CreateGetTextWidth = (fontSize = 12, fontWeight = 'normal', fontFamily = "Robot") => {

    if (!document) return 0;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    context!.font = `${fontWeight} ${fontSize}px ${fontFamily}`;

    return (text: string) => {
        if (!context) return 0;
        const metrics = context!.measureText(text);
        return metrics.width;
    }
}

/**
 * 初始化锁定列的值
 * @param value 锁定列的值
 */
export const initFixedValue = (value?: Fixed) => {
    if (value === true || value === "left") {
        return "left"
    } else if (value === "right") {
        return "right"
    } else {
        return "center";
    }
}

/**
 * 对表头数据进行格式化
 */
export const getGroupColumns = (columns: Column[], columnMap: Map<string, Column>) => {
    // 格式化后的树形表头
    let groupColumns: Column[] = [];
    // 最末级表头集合
    const lastLevelColumns: Column[] = [];
    // 表头的索引平铺
    columnMap.clear();

    const deep = (cols: Column[], parent?: Column) => {

        for (const item of cols) {
            const col = { ...item, parent };

            if (Array.isArray(col.children) && col.children.length) {
                col.children = deep(col.children, col);
            } else {
                // 保存到字典中
                columnMap.set(col.dataIndex, col);
                // 保存到末级中
                lastLevelColumns.push(col);
            }
        }

        return cols;
    }

    groupColumns = deep(columns);

    return {
        groupColumns,
        lastLevelColumns,
        columnMap
    }
}