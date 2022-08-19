import { defineComponent, h, ref, toRefs, computed, reactive, CSSProperties, inject, Ref } from 'vue';
import { row, checkbox, fixed, RowCheckChange, columns, Row, Column } from "./TableProps"
import TableRowCell from "./TableRowCell"
import CheckBox from "../../checkbox/index";
import { DeepChildren, DeepParent, GetStyleOfRect } from './utils';
import { IconMeriComponentArrowRight, IconMeriComponentArrowDown } from "meri-icon";


const TableRow = defineComponent({
    name: "TableRow",
    props: {
        checkbox,
        fixed,
        RowCheckChange,
        columns,
        row
    },
    emits: ['CheckChange'],
    setup(props, { slots, attrs, emit }) {

        let {
            row,
            columns,
        } = toRefs(props);
        // 树形列需要的样式
        const style: CSSProperties = {};
        if (row.value.level) {

            let width = (row.value.level || 0) * 24 + 16;

            if(row.value.level && (!row.value.children || !row.value.children.length)){
                width+=20;
            }

            style.paddingLeft = `${width}px`;
        }

        // 展开收起变化
        const arrowChange = () => {

            row.value.open = !row.value.open;

            const oldSize = row.value.size!;
            // 通过子级控制当前行的高度
            DeepChildren((item, parent) => {

                item.size = item.height;

                if (parent && parent.size) {
                    if (row.value.open) {
                        parent.size += item.height!;
                    } else {
                        parent.size -= item.height!;
                    }
                }

            }, row.value.children, row.value, false);

            // 计算出变化的差距
            const changeLen = row.value.size! - oldSize;
            // 修改父级对应得高度
            DeepParent(row.value, (parent, item) => {

                if (parent && parent.size) {
                    // 减去之前的高度
                    parent.size += changeLen;
                }
            });
        }
        // 展开手机图标
        const arrow = () => {
            return (
                <div class="m-table-rows-group-row-column-arrow" onClick={arrowChange}>{row.value.open ? <IconMeriComponentArrowDown size={24} /> : <IconMeriComponentArrowRight size={24} />}</div>
            )
        }

        // 基础表格的复现框
        const baseCheckBox = () => {

            const style: CSSProperties = {}
            if (props.fixed) {
                style.left = 0;
            }

            return props.checkbox ? (<div class="m-table-rows-group-row-check" style={style}>
                <CheckBox onChange={() => props.RowCheckChange && props.RowCheckChange(props.row)} modelValue={props.row.checked}></CheckBox>
            </div>) : null
        }

        // 正常行信息
        const renderRow = () => {

            return columns.value.map((column: Column, index) => column.show ? <div class={[
                "m-table-rows-group-row-column",
                `m-table-rows-group-row-column-${column.fixed}`,
                (column.scrollLeft ? "m-table-scroll-left" : null),
                (column.scrollRight ? "m-table-scroll-right" : null),
                column?.onReSize ? "m-table-resize" : null
            ]
            } style={!index ? Object.assign(GetStyleOfRect(column), style) : GetStyleOfRect(column)}>
                {
                    // 树形展开收起
                    !index && row.value.children?.length ? arrow() : null
                }
                {
                    !index && row.value.checkbox ? <div class="m-table-rows-group-row-column-checkbox"><CheckBox onChange={() => props.RowCheckChange && props.RowCheckChange(props.row)} modelValue={props.row.checked}></CheckBox></div> : null
                }
                {
                    // 每个列信息的渲染
                    slots[column.dataIndex] ? slots[column.dataIndex]!(row.value) : <span class="m-table-rows-group-row-column-cell">{row.value[column.dataIndex]}</span>
                }
            </div> : null)
        }
        // 自定义Slot 行信息
        const renderSlotRow = (row: Row) => {
            return slots.row ? slots.row({ row }) : null;
        }

        return () => {

            return (
                // 行分组
                <div class="m-table-rows-group">
                    {/* 单行信息 */}
                    <div class="m-table-rows-group-row" >
                        {
                            row.value.slot ? renderSlotRow(row.value) : [
                                // 复选信息
                                baseCheckBox(),
                                // 列信息
                                renderRow()
                            ]
                        }
                    </div>
                    {
                        Array.isArray(row.value.children) && row.value.open ? row.value.children.map((row: Row) => <TableRow key={row.id} {...props} row={row}>
                            {{ ...slots }}
                        </TableRow>) : null
                    }
                </div>
            )
        }
    }
})
export default TableRow;