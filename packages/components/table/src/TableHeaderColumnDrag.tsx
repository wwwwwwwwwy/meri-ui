import { defineComponent, h, PropType, ref, watch } from 'vue';
import { Column, tableDragChange } from "./TableProps"
import { useMouse, useMousePressed } from '@vueuse/core';

const TableHeaderColumnDrag = defineComponent({
    name: "TableHeaderColumnDrag",
    props: {
        column: Object as PropType<Column>,
        tableDragChange
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        const el = ref();
        // 当前鼠标是否被按下
        const { pressed } = useMousePressed({ target: el })
        // 鼠标移动的距离
        const { x } = useMouse()

        watch(x, (newVal, oldVal) => {

            if (props.column) {
                if (pressed.value) {
                    if (props.tableDragChange) {
                        props.tableDragChange(props.column, newVal - oldVal)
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