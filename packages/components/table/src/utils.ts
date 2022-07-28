import { CSSProperties } from "vue";
import { get } from "lodash"
import { Column, Rect, Row } from "./TableProps";
import { Size } from '../../utils/types';

// 默认文字朝向
export const DefaultAlign = "left";


/**
 * 根据传入的配置返回文字的样式
 * @param rect 矩形配置信息
 */
export const GetStyleOfRect = (rect: Rect) => {
    // 获取矩形配置
    const { width, minWidth, maxWidth, align, ellipsis } = rect;

    const style: CSSProperties = {
        textAlign: align || DefaultAlign,
        width,
        minWidth,
        maxWidth
    };

    // 如果文字需要超出...
    if (ellipsis) {
        style.whiteSpace = "normal";
        style.overflow = "hidden";
        style.textOverflow = "ellipsis";
    }

    return style;
}




/**
 * 将每行数据转换成为符合表格的行数据
 * @param columns 当前表头
 * @param data 当前数据
 */
export const DataSrouceItem2Row = (columns: Column[], data: any) => {
    let row: Row = {
        // 当前行的单元格
        cells: [],
        // 当前的子行
        children: [],
        // 当前对象信息
        obj: null
    }

    // 获取最低级的列信息
    const cols: Column[] = [];

    // 递归获取最末级的列信息
    function deep(item: Column) {
        if (Array.isArray(item.children) && item.children.length) {
            item.children.forEach(deep);
        } else {
            cols.push(item);
        }
    };

    columns.forEach(deep);

    /**
     * 递归获取所有的行信息 
     * @param cols 列信息
     * @param data 单行信息
     */
    function deepRow(cols: Column[], data: any) {
        // 创建单行的对象
        let row: Row = {
            // 当前行的单元格
            cells: [],
            // 当前的子行
            children: [],
            // 当前对象信息
            obj: null
        }
        // 循环表头的列获取每行的列信息
        for (const item of cols) {

            const key = Array.isArray(item.dataIndex) ? item.dataIndex.join(".") : item.dataIndex;

            const cell = {
                text: get(data, key),
                ...item
            }

            // 保存当前行的列信息
            row.cells.push(cell);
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