import { defineComponent, h, toRefs, PropType, computed, reactive, CSSProperties, inject, Ref, watch, ref, Teleport } from 'vue';
import { Column, columns } from "./TableProps"
import { IconMeriActionSetting } from "meri-icon"
import { useDropZone, useElementBounding } from '@vueuse/core';
import CheckBox from "../../checkbox/index";
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";
import { round } from "lodash";
import { arrMoveTo } from './utils';
import dots from "../../../static/img/dots.png"


const TableSetting = defineComponent({
    name: "TableSetting",
    props: {
        // 当前表头
        columns,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {
        // 当前弹窗显示
        const open = ref(false);

        // 当前列表
        const list = ref<HTMLDivElement>();

        let {
            columns
        } = toRefs(props);

        const clickVal = ref<Column>();
        const moveVal = ref<Column>();
        const endVal = ref<Column>();

        const dragstart = (item: Column, e: Event): void => {
            clickVal.value = item;
            // e.preventDefault();
        }
        const dragenter = (item: Column, e: Event): void => {
            moveVal.value = item;
            e.preventDefault();
        }
        const dragend = (item: Column, e: any): void => {

            // 当前鼠标的位置以及每个对象的高
            const { layerY = 0, srcElement: { offsetHeight = 0 } } = e;
            // 获取目标的索引
            const targetIndex = round((layerY + list.value!.scrollTop) / offsetHeight);
            // 获取原有的位置
            const oldIndex = columns.value.indexOf(item);
            // 
            if (oldIndex === targetIndex) return;

            // 处理对应的移动
            arrMoveTo(item, targetIndex, columns.value);

            e.preventDefault();
            // 重新计算表头
            if (reInitTableHeader) {
                reInitTableHeader(columns.value)
            }
        }


        // 计算弹窗的定位信息
        const refIcon = ref<HTMLDivElement>()
        const { right, bottom } = useElementBounding(refIcon)
        const position = computed<CSSProperties>(() => {
            return {
                top: `${bottom.value}px`,
                left: `${right.value}px`,
            }
        })

        const reInitTableHeader = inject<(items: Column[]) => void>('reInitTableHeader')

        /**
         * 点击图标切换
         */
        const onClick = () => {
            open.value = !open.value;
        }

        /**
         * 单个复现改变回调
         * @param item 当前列
         * @param state 被修改后台的装填
         */
        const onChange = (item: Column, state: CheckboxState) => {
            if (item.onlyShow) return;

            item.show = state === CheckboxState.checked;

            // 重置表头
            if (reInitTableHeader) {
                reInitTableHeader(columns.value);
            }
        }

        return () => {



            return (
                // 单元格
                <div class="m-table-viewport-container-setting" ref={refIcon}>
                    <IconMeriActionSetting onClick={onClick}></IconMeriActionSetting>
                    {
                        open.value ? (<Teleport to="body">
                            <div style={position.value} ref={list} class="m-table-setting-view">
                                {
                                    columns.value.map((col: Column, index) => (<div key={col.dataIndex} onDragstart={(e) => dragstart(col, e)} onDragenter={(e) => dragenter(col, e)} onDragend={(e) => dragend(col, e)} onDragover={e => e.preventDefault()} draggable="true" class="column-item">
                                        <img draggable="false" class="column-item-img" src={dots} />
                                        <CheckBox disabled={col.onlyShow} onChange={(state) => onChange(col, state)} modelValue={col.onlyShow || col.show ? CheckboxState.checked : CheckboxState.uncheck}></CheckBox>
                                        <span class="column-item-title">{col.title}</span>
                                    </div>))
                                }
                            </div>
                        </Teleport>) : null
                    }
                </div>
            )
        }
    }
})
export default TableSetting;