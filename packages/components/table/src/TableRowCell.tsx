import { defineComponent, h, toRefs, PropType, computed, reactive, CSSProperties, inject, Ref, watch } from 'vue';
import { cell, Column, row } from "./TableProps"
import { GetStyleOfRect } from './utils';


const TableRowCell = defineComponent({
    name: "TableRowCell",
    props: {
        row,
        column: {
            type: Object as PropType<Column>
        },
        dataIndex: {
            type: String as PropType<string>
        }
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        let {
            column
        } = toRefs(props);

        const title = computed(() => {
            return "--";

        })



        const dataColumnMap = inject<Map<string, Column>>("dataColumnMap")

        let col = dataColumnMap!.get(props.dataIndex!);
        debugger;
        return () => {
            const style = GetStyleOfRect(column.value!);
            return (
                // 单元格
                <div class="m-table-rows-group-row-column">
                    <span class="m-table-rows-group-row-column-cell" style={style}>{column.value?.width}</span>
                </div>
            )
        }
    }
})
export default TableRowCell;