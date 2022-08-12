import { defineComponent, h, PropType, ref, watch } from 'vue';
import { Column, tableDragChange } from "./TableProps"
import { useMouse, useMousePressed } from '@vueuse/core';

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
            }
        })

        watch([pressed, x], (newVal, oldVal) => {

            if (newVal[0]) {
                if (props.column && props.column.width) {
                    props.column.width += newVal[1] - oldVal[1];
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