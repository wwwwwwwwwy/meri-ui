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
        // 当前弹窗显示
        const open = ref(false);

        // 计算弹窗的定位信息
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
                    <IconMeriActionSetting onClick={onClick}></IconMeriActionSetting>
                    {
                        open.value ? (<Teleport to="body">
                            <div style={position.value} class="m-table-setting-view">
                                {
                                    columns.value.map((col: Column) => (<div class="column-item">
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