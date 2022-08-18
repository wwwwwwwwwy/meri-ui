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

        watch([pressed], ([pressed]) => {
            if (props.column) {
                props.column.onReSize = pressed;


                if (props.column.parent && props.column.parent.children?.at(-1) === props.column) {
                    DeepParent(props.column, (parent) => {
                        parent.onReSize = pressed;
                    })
                }

                if (props.column.children) {
                    DeepChildren((item, parent, index) => {
                        if (index === parent!.children!.length - 1) {
                            item.onReSize = pressed;
                        }
                    }, props.column.children, props.column)
                }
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

                    if (props.column.children) {
                        DeepChildren((item, parent, index) => {
                            if (item.width) {
                                item.width += diff / (parent!.children!.length);
                            }
                        }, props.column.children, props.column)
                    }
                }
            }
        })

        return () => {
            return (
                <div class="m-table-viewport-container-group-column-cell-title-drag" ref={el}></div>
            )
        }
    }
})
export default TableHeaderColumnDrag;