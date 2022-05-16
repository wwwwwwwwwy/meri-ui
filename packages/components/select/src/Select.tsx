import {defineComponent, h, ref, computed, CSSProperties} from 'vue';
import {Flow} from '../../utils/types';
import Popup from '../../popup/src/Popup';
import _, {divide, flow} from "lodash"
import {selectProps, selectEmits, selectSlots} from "./SelectProps";
import {templateRef, useElementBounding} from '@vueuse/core';
import {popupParentVarsStyle} from "../../utils/popup";


const Select = defineComponent({
    components: {
        Popup
    },
    name: "Select",
    props: selectProps,
    emits: selectEmits,
    slots: selectSlots,
    setup(props, {slots, attrs, emit}) {


        // 当前组件
        const refTarget = templateRef<HTMLElement>('target', null);
        // 当前图标
        const refIcon = templateRef<HTMLElement>('icon', null);
        // 当前输入框
        const refInput = templateRef<HTMLElement | HTMLInputElement>('input', null);
        // 当前弹窗的对象
        const redWindow = templateRef<HTMLElement>('window', null);
        // 当前显示的弹窗
        const refPopup = templateRef<HTMLElement>('popup', null);


        // 私有的展开收齐状态
        const selfOpen = ref(true);

        const open = computed(() => props.open === void 0 ? selfOpen : props.open)

        const onClick = (event: Event) => {
            if (props.disabled) {
                event.preventDefault();
                return;
            }

            // showPop.value = true
            emit('click', event);
        };

        return () => {

            // 获取按钮是Icon 合适对应得Select
            const classNames = ['m-select'];
            const disabled = props.disabled;
            if (disabled) classNames.push("disabled");


            const selectProps = {
                ...attrs,
                disabled,
                onClick,
                class: classNames,
            };

            const inputProps = {
                readonly: props.showSearch,
            }

            // 当前显示选中的内容
            const input = <input class="innert_select" {...inputProps} type="text" value={props.moduleValue}/>;
            // 下拉图标
            const icon = <span class="icon IconUp"></span>;
            // 下拉弹窗
            const windowStyle: CSSProperties = popupParentVarsStyle(refTarget)
            const window = open.value || true ? (
                <teleport to="body">
                    <div style={windowStyle}>
                        123
                    </div>
                </teleport>
            ) : null;

            // 弹窗的内容
            return (
                <div  {...selectProps} ref="refTarget">
                    {input}
                    {icon}
                    {window}
                </div>
            )
        }
    }
})
export default Select;
