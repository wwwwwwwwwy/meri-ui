// 排序的用的组件
import { defineComponent, PropType } from "vue";
import { Column, SortOrder, tableSortChange } from "./TableProps"
import { IconMeriComponentArrowUp, IconMeriComponentArrowDown } from "meri-icon";

const TableSort = defineComponent({
    name: "TableSort",
    props: {
        // 是否允许排序
        column: Object as PropType<Column>,
        // 表格排序的改变
        tableSortChange
    },
    emit: ["change"],
    setup(props) {

        // 明确传入的排序规则
        const onChange = (e: Event, state: SortOrder) => {

            e.stopPropagation();
            // 相同的点击不进行处理
            if (state === props.column?.defaultSortOrder) return;

            if (props.tableSortChange) {
                if (props.column) {
                    props.tableSortChange(props!.column, state)
                }
            }
        }

        return () => {

            // console.log("TableSortReRender")

            return (
                <div class="m-table-table-sort">
                    <span onClick={(e) => onChange(e, 'ascend')} class={["m-table-table-sort-icon", props.column?.defaultSortOrder === 'ascend' ? 'on' : '']}>
                        {/* 向上箭头 */}
                        <IconMeriComponentArrowUp size={16} />
                    </span>
                    {/* 向下箭头 */}
                    <span onClick={(e) => onChange(e, 'descend')} class={["m-table-table-sort-icon", props.column?.defaultSortOrder === 'descend' ? 'on' : '']}>
                        <IconMeriComponentArrowDown size={16} />
                    </span>
                </div >
            )
        }
    }
})

export default TableSort;