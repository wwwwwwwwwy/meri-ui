import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties } from 'vue';
import { row } from "./TableProps"


const TableRow = defineComponent({
    name: "TableRow",
    props: {
        row,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {


        return () => {

            return (

                <div class="m-table-viewport-container-group-column" {...attrs}>


                    <div class="m-table-viewport-container-group">

                    </div>

                </div>

            )
        }
    }
})
export default TableRow;