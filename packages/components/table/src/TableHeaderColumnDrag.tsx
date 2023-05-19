import { defineComponent, h, nextTick, PropType, ref, watch, toRefs } from 'vue';
import { Column, tableDragChange } from "./TableProps"
import { useElementBounding, useMouse, useMouseInElement, useMousePressed } from '@vueuse/core';
import { DeepChildren, DeepParent } from './utils';

const TableHeaderColumnDrag = defineComponent({
    name: "TableHeaderColumnDrag",
    props: {
        column: Object as PropType<Column>,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        const el = ref();
        // 获取当前列
        let {
            column,
        } = toRefs(props);

        // 递归最后一个子集
        const deepLastChild = (col: Column, callback: (col: Column) => void) => {
            if (col.children && col.children.length) {
                const item = col.children.at(-1);
                if (item) {
                    callback(item);
                    deepLastChild(item, callback);
                }
            }
        }

        // 当前鼠标是否被按下
        const { pressed } = useMousePressed({ target: el })
        // 鼠标移动的距离
        const { x } = useMouse();

        const move = "col-resize";

        // 用于记录当前整个文档的手型
        let cursor: string = move;
        // 监听鼠标的按压事件
        watch([pressed], ([pressed]) => {

            if (pressed) {
                if (document.body.style.cursor != cursor) {
                    cursor = document.body.style.cursor;
                }
                document.body.style.cursor = move;
            } else {
                document.body.style.cursor = cursor;
                cursor = move;
            }

            if (props.column) {

                // 因为合并列之后会存在单元格不显示的情况，拖拽的线会断
                props.column.onReSize = pressed;

                DeepParent(props.column, (parent, item) => {
                    if (parent && parent.children?.at(-1) === item && item.onReSize === pressed) {
                        parent.onReSize = pressed;
                    }
                })


                deepLastChild(props.column, (col) => {
                    col.onReSize = pressed;
                })
            }
        })

        watch([pressed, x], (newVal, oldVal) => {
            // 获取移动的距离
            const diff = newVal[1] - oldVal[1];

            if (newVal[0]) {

                // 用于保存所有纵向相关联的列
                const cols: Column[] = [];

                if (column.value) {
                    // 添加父级
                    DeepParent(column.value, (parent) => {
                        cols.push(parent);
                    })
                    // 添加自身
                    cols.push(column.value);
                    // 添加最后的子集
                    deepLastChild(column.value, (col) => cols.push(col));
                }
                // 获取表头的最下一行中的列
                const lastCol = cols.at(-1);

                if (lastCol && lastCol.colWidth) {
                    // 改变之后的结果
                    let result = lastCol.colWidth + diff;
                    // 计算最后实际的值
                    if (lastCol.minWidth) result = Math.max(result, lastCol.minWidth);
                    if (lastCol.maxWidth) result = Math.min(result, lastCol.maxWidth);
                    // 获取需要同步的变化值
                    const change_size = result - lastCol.colWidth;
                    // 同步所有的宽度
                    for (const col of cols) {
                        if (col.colWidth) {
                            col.colWidth += change_size;
                        }
                    }
                }
            }
        })

        return () => {
            return (
                <div class="meri-table-header-drag" ref={el}></div>
            )
        }
    }
})
export default TableHeaderColumnDrag;