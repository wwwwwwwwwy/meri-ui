import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties } from 'vue';
import { Column, SortOrder, tableSortChange } from "./TableProps"
import { GetStyleOfRect } from './utils';
import { IconMeriActionTips } from "meri-icon";
import Popover from "../../popover"
import TableSort from "./TableSort";

const TableHeaderColumn = defineComponent({
    name: "TableHeaderColumn",
    props: {
        column: Object as PropType<Column>,
        tableSortChange
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        return () => {

            // console.log("TableHeaderColumnReRender")

            const style = GetStyleOfRect(props.column!);

            // 默认获取传入排序规则
            const onClick = () => {
                debugger;
                const stateList: SortOrder[] = ['ascend', 'descend', undefined];

                let index = stateList.indexOf(props.column?.defaultSortOrder);
                if (index >= stateList.length - 1) {
                    index = -1
                }

                if (props.column) {

                    if (props.tableSortChange) {

                        props.tableSortChange(props.column, stateList[index + 1])
                    }
                }
            }

            return (

                <div class="m-table-viewport-container-group-column" {...attrs} style={style}>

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
                                props.column?.sortOder ? <TableSort {...props}></TableSort> : null
                            }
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