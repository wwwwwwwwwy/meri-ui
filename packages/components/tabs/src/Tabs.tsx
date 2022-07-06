/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, PropType, ref, watch, onMounted, nextTick, watchEffect} from 'vue';
import {Size} from '../../utils/types';
import {templateRef} from "@vueuse/core";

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
        // 当前组件
        const refTabs = templateRef<HTMLElement>('refTabs', null);

        //线性模式////////////////

        //bar 位置样式
        const inkBarStyle = ref({left: "0"});

        if (props.type === "line") {
            // 初始化bar left
            onMounted(() => {
                updateInkBarStyle()
            })

            watch(() => props.modelValue, (cb) => {
                void nextTick(() => {
                    updateInkBarStyle()
                })
            })


            //线性的选中bar长度
            const lineInkBar = props.size === "large" ? 96 : 40;


            // line bar 位置
            function updateInkBarStyle() {
                const e: any = refTabs.value?.querySelector(".m-tab__active");
                let offsetLeft = e?.offsetLeft;
                let offsetWidth = e?.offsetWidth;
                if (offsetWidth > lineInkBar) {
                    offsetLeft = (offsetLeft + (offsetWidth / 2)) - (lineInkBar / 2);
                }
                inkBarStyle.value.left = `${offsetLeft}px`;
            }

        }

        function getTip(item: any) {
            if (item?.tip && props.type === "line") return (<span class="m-tab__tip">{item.tip}</span>)
            return null
        }

        ///线性模式结束///////////////////////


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

        // 点击事件
        function click(item: any, e: any) {
            if (item.disabled) return;
            emit("update:modelValue", item.id);
            emit("change", item, e);
        }


        return () => {
            return (
                <div ref="refTabs" {...tabsProps}>
                    {
                        props.items.map((item: any, index: number) => {
                            return (
                                <div class={getStyle(item)} onClick={(e) => click(item, e?.target)}>
                                    {item.name}
                                    {/*显示tip小红点*/}
                                    {getTip(item)}
                                </div>
                            )
                        })
                    }
                    {props.type == "line" && <div class="m-tabs-inkBar" style={inkBarStyle.value}></div>}
                </div>
            )
        }
    }
})
export default Tabs;
