import { defineComponent, h, toRefs, PropType, computed, reactive, CSSProperties, inject, Ref, watch, ref, Teleport } from 'vue';
import { Column, columns } from "./TableProps"
import { IconMeriActionSetting } from "meri-icon"
import { useElementBounding } from '@vueuse/core';
import CheckBox from "../../checkbox/index";
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";


const TableSetting = defineComponent({
    name: "TableSetting",
    props: {
        // 当前表头
        columns,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        const refIcon = ref<HTMLDivElement>()

        const { right, bottom } = useElementBounding(refIcon)

        const position = computed<CSSProperties>(() => {
            return {
                top: `${bottom.value}px`,
                left: `${right.value}px`,
            }
        })

        const reInitTableHeader = inject<(col: Column) => void>('reInitTableHeader')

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
                reInitTableHeader(item);
            }
        }

        let {
            columns
        } = toRefs(props);

        return () => {

            return (
                // 单元格
                <div class="m-table-viewport-container-setting" ref={refIcon}>
                    <IconMeriActionSetting></IconMeriActionSetting>
                    <Teleport to="body">
                        <div style={position.value} class="m-table-setting-view">
                            {
                                columns.value.map(col => (<div class="column-item">
                                    <CheckBox onChange={(state) => onChange(col, state)} modelValue={col.show ? CheckboxState.checked : CheckboxState.uncheck}></CheckBox>
                                    <span class="column-item-title">{col.title}</span>
                                </div>))
                            }
                        </div>
                    </Teleport>
                </div>
            )
        }
    }
})
export default TableSetting;