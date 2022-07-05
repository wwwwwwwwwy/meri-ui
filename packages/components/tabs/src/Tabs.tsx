/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, PropType} from 'vue';
import {Size} from '../../utils/types';

export const tabsProps = {
    // 类型
    type: {
        default: "line",
        type: String as PropType<'line' | 'segment' | 'border'>,
    },
    //大小
    size: {
        default: "medium",
        type: String as PropType<Size>,
    },
    // 选中的值
    modelValue: {
        type: String as PropType<string>,
        default: null
    },
    // 当前的选项
    items: {
        type: Array as PropType<any>,
        default: () => []
    },
    // 回调函数
    change: {
        type: Function as PropType<(value: string) => void>,
    }
};

const Tabs = defineComponent({
    name: "Tabs",
    props: tabsProps,
    emits: ["update:modelValue", "change"],
    setup(props, {slots, attrs, emit}) {

        console.log(props);

        // props
        const tabsProps = {
            class: [
                `m-tabs`,
                `m-tabs--${props.type}`,
                `m-tabs--${props.type}-${props.size}`
            ],
        }

        // 获取item style
        function getStyle(item: any) {
            const classNames = ["m-tab"];

            // 如果是选中的
            if (props.modelValue === item.id) {
                classNames.push("m-tab__active");
            }

            // 如果是禁用的
            if (item.disabled) {
                classNames.push("m-tab__disabled");
            }

            return classNames
        }

        function click(item: any, e: Event) {
            if (item.disabled) return;
            emit("update:modelValue", item.id);
            emit("change", item);

        }

        return () => {
            return (
                <div {...tabsProps}>

                    {
                        props.items.map((item: any, index: number) => {
                            return (
                                <div class={getStyle(item)} onClick={(e) => click(item, e)}>
                                    <span class="m-tab__name ">页签一</span>

                                    {/*显示tip小红点*/}
                                    {(item?.tip && props.type === "line") && <span class="m-tab__tip">4</span>}
                                </div>
                            )
                        })
                    }
                    {/*<div class="m-tab  ">*/}
                    {/*    <span class="m-tab__name">页签二</span>*/}
                    {/*    <span class="m-tab__tip">4</span>*/}
                    {/*</div>*/}
                    {/*<div class="m-tab ">*/}
                    {/*    <span class="m-tab__name">页签二</span>*/}
                    {/*</div>*/}
                    {/*<div class="m-tab m-tab__disabled">*/}
                    {/*    <span class="m-tab__name">页签三</span>*/}
                    {/*</div>*/}
                </div>
            )
        }
    }
})
export default Tabs;
