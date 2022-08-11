import { defineComponent, h, ref, PropType, toRefs } from 'vue';
import { Column, SortOrder, tableDragChange, tableSortChange } from "./TableProps"
import { getSortState, GetStyleOfRect } from './utils';
import { IconMeriActionTips } from "meri-icon";
import Popover from "../../popover"
import TableSort from "./TableSort";
import TableHeaderColumnDrag from './TableHeaderColumnDrag';

const TableHeaderColumn = defineComponent({
    name: "TableHeaderColumn",
    props: {
        column: Object as PropType<Column>,
        tableSortChange,
        tableDragChange
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        const { column } = toRefs(props);

        return () => {

            const style = GetStyleOfRect(column.value!);

            console.log(style);

            // 默认获取传入排序规则
            const onClick = () => {

                const sortOrderState = getSortState(column.value?.sortOrder)
                // 调用父级得回调
                if (props.tableSortChange) {
                    props.tableSortChange(column.value!, sortOrderState)
                }
            }

            return (

                <div class={[
                    "m-table-viewport-container-group-column",
                    `m-table-viewport-container-group-column-${column.value?.fixed}`,
                    (column.value?.scrollLeft ? "m-table-scroll-left" : null),
                    (column.value?.scrollRight ? "m-table-scroll-right" : null),
                    column.value?.onReSize ? "m-table-resize" : null
                ]} {...attrs} style={style}>

                    <div onClick={onClick} class={["m-table-viewport-container-group-column-cell", "hover", !props.column?.children ? "last" : ""]}>
                        {/* 文字信息 */}
                        <span class="m-table-viewport-container-group-column-cell-title">
                            {/* 文字信息 */}
                            <span class="m-table-viewport-container-group-column-cell-title-text" v-ellipsis>
                                {props.column?.title}
                            </span>
                            {/* 图标描述 */}
                            {
                                props.column?.desc ? <p class="m-table-viewport-container-group-column-cell-title-icon">
                                    <Popover content={props.column.desc}>
                                        <IconMeriActionTips></IconMeriActionTips>
                                    </Popover>
                                </p> : null
                            }
                            {/* 当前列是否支持排序 */}
                            {
                                props.column?.sorter ? <TableSort {...props}></TableSort> : null
                            }
                            {
                                <TableHeaderColumnDrag column={props.column}></TableHeaderColumnDrag>
                            }
                        </span>

                    </div>
                    {/* {
                        props.column?.children ? (<div class="m-table-viewport-container-group">
                            {
                                props.column?.children ? props.column?.children.map(column => {
                                    return <TableHeaderColumn column={column}></TableHeaderColumn>
                                }) : null
                            }
                        </div>) : null
                    } */}


                </div>

            )
        }
    }
})
export default TableHeaderColumn;