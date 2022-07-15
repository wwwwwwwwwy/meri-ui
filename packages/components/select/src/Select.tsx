import {defineComponent, h, ref, computed, CSSProperties} from 'vue';
import {Flow} from '../../utils/types';
import _, {divide, flow} from "lodash"
import {selectProps, selectEmits, selectSlots} from "./SelectProps";
import {templateRef, useElementBounding} from '@vueuse/core';
import {popupParentVarsStyle, popupParentVarsStyleByElementBounding} from "../../utils/popup";


const Select = defineComponent({
    name: "Select",
    props: selectProps,
    emits: selectEmits,
    slots: selectSlots,
    setup(props, {slots, attrs, emit}) {


        // 当前组件
        const selectRef = templateRef<HTMLElement>('select', null);

        // 当前组件的属性
        const selectElementBounding = useElementBounding(selectRef);


        // 私有的展开收齐状态
        const popupOpen = ref(true);


        const selectAttrs = {
            class: ['m-select']
        }

        const inputAttrs = {
            disabled: false,
            placeholder: props.placeholder,
            readonly: true,
            value: props.moduleValue,
            onClick: () => {
                popupOpen.value = true;
            }
        }


        console.log(props.moduleValue);


        //禁用
        if (props.disabled) {
            selectAttrs.class.push('m-select-disabled');
            inputAttrs.disabled = true;
        }


        // 启用搜索
        if (props.showSearch) {
            inputAttrs.readonly = false;
            selectAttrs.class.push('m-select-search');
        }


        return () => {

            const input = <input type="text" {...inputAttrs} class="m-select-input"/>;

            const icon = <span class="icon IconUp rotate"></span>;


            const popupStyle: CSSProperties = popupParentVarsStyleByElementBounding(selectElementBounding, Flow.bottomLeft);

            popupStyle.width = selectElementBounding.width.value + 'px';
            popupStyle.zIndex = 100;
            popupStyle.transform = 'translate(-100%, 6px)';


            const itemClick = (item: any, index: number) => {
                popupOpen.value = false;
                // emit("update:modelValue", item.name)
                inputAttrs.value = item.name
            }


            const popup = popupOpen.value && props.options.length > 0 ? (
                <teleport to="body">
                    <div style={popupStyle} class="m-select-popup">
                        {props.options.map((item: any, index: number) => <section
                            onClick={itemClick.bind(this, item, index)}
                            class="m-select-popup--item">{item.name}</section>)}
                    </div>
                </teleport>
            ) : null;


            // 弹窗的内容
            return (
                <div {...selectAttrs} ref="select">
                    {input}
                    {icon}
                    {popup}
                </div>
            )
        }
    }
})
export default Select;
