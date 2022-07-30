import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties } from 'vue';
import { Column } from "./TableProps"
import { DefaultAlign, GetStyleOfRect } from './utils';

const TableHeaderColumn = defineComponent({
    name: "TableHeaderColumn",
    props: {
        column: Object as PropType<Column>,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        return () => {

            const style = GetStyleOfRect(props.column!);

            return (

                <div class="m-table-viewport-container-group-column" {...attrs} style={style}>

                    <div class={["m-table-viewport-container-group-column-cell", !props.column?.children ? "last" : ""]}>

                        <span class="m-table-viewport-container-group-column-cell-title" style={style} v-ellipsis>
                            {props.column?.title}
                        </span>

                    </div>
                    {
                        props.column?.children ? (<div class="m-table-viewport-container-group">
                            {
                                props.column?.children ? props.column?.children.map(column => {
                                    return <TableHeaderColumn column={column}></TableHeaderColumn>
                                }) : null
                            }
                        </div>) : null
                    }


                </div>

            )
        }
    }
})
export default TableHeaderColumn;