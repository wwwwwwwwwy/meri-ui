import { defineComponent, h, PropType, ref, watch } from 'vue';
import { Column, tableDragChange } from "./TableProps"
import { useMouse, useMousePressed } from '@vueuse/core';
import { DeepChildren, DeepParent } from './utils';

const TableHeaderColumnDrag = defineComponent({
    name: "TableHeaderColumnDrag",
    props: {
        column: Object as PropType<Column>,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        const el = ref();
        // 当前鼠标是否被按下
        const { pressed } = useMousePressed({ target: el })
        // 鼠标移动的距离
        const { x } = useMouse()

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

        watch([pressed], ([pressed]) => {
            if (props.column) {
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
            const diff = newVal[1] - oldVal[1];
            if (newVal[0]) {
                if (props.column && props.column.width) {
                    props.column.width += diff;

                    DeepParent(props.column, (parent) => {
                        if (parent.width) {
                            parent.width += diff;
                        }
                    })

                    deepLastChild(props.column, (col) => {
                        if (col.width) {
                            col.width += diff;
                        }
                    })

                    // if (props.column.children) {
                    //     DeepChildren((item, parent, index) => {
                    //         if (item.width) {
                    //             item.width += diff / (parent!.children!.length);
                    //         }
                    //     }, props.column.children, props.column)
                    // }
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