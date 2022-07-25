/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, PropType, ref, watch, onMounted, nextTick, watchEffect} from 'vue';
import {Size} from '../../utils/types';
import {templateRef, useCurrentElement} from "@vueuse/core";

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

        // 当前组件
        const el = useCurrentElement();

        const barStyle = ref({left: "0", width: "0"});


        // line bar 位置
        // function updateBarStyle() {
        //     let e: HTMLElement = elTabs.value?.querySelector(".m-tab__active") as HTMLElement;
        //
        //     let barSize = 96;
        //
        //     if (props.type === "line" && props.size === "large") {
        //         barSize = 40;
        //     }
        //
        //     let offsetLeft = e?.offsetLeft;
        //     let offsetWidth = e?.offsetWidth;
        //     console.log(e.clientWidth);
        //
        //     if (props.type != "line") {
        //         barSize = offsetWidth;
        //         barStyle.value.left = `${offsetLeft}px`;
        //     }
        //     if (offsetWidth > barSize) {
        //         offsetLeft = (offsetLeft + (offsetWidth / 2)) - (barSize / 2);
        //     }
        //     barStyle.value.left = `${offsetLeft}px`;
        // }

        // props
        const tabsProps = {
            class: [
                `m-tabs`,
                `m-tabs--${props.type}`,
                `m-tabs--${props.type}-${props.size}`
            ],
        }

        // 获取item getClass
        function getClass(item: any) {
            const classNames = ["m-tab"];

            // 如果是选中的
            if (props.modelValue === item.id) {
                classNames.push("m-tab__active");
            }

            // 如果是禁用的
            if (item.disabled) {
                classNames.push("m-tab__disabled");
            }

            if (item.name.length > 4) {
                classNames.push("m-tabs-padding");
            }

            return classNames
        }


        // 点击事件
        function click(item: any, e: any) {
            if (item.disabled) return;
            emit("update:modelValue", item.id);
            emit("change", item, e);
        }

        function getBarSize(elActive: HTMLElement) {
            if (props.type === "line") {
                if (props.size === "medium") {
                    return 40;
                }
                return 96;
            }

            return elActive.offsetWidth;
        }

        // bar
        function updateBarStyle() {
            let elActive: HTMLElement = el.value?.querySelector(".m-tab__active") as HTMLElement;

            let barSize = getBarSize(elActive) as number;


            let offsetLeft = elActive?.offsetLeft;
            let offsetWidth = elActive?.offsetWidth;

            if (elActive?.offsetWidth > barSize) {
                offsetLeft = (offsetLeft + (offsetWidth / 2)) - (barSize / 2);
            }

            barStyle.value.width = `${barSize}px`;
            barStyle.value.left = `${offsetLeft}px`;

        }

        // 初始化bar left
        void nextTick(() => {
            updateBarStyle();
        })

        watch(() => props.modelValue, async (cb) => {
            await nextTick()
            updateBarStyle();
        })


        return () => {
            return (
                <div  {...tabsProps}>
                    <div class="m-tabs-content">
                        {
                            props.items.map((item: any, index: number) => {
                                return (
                                    <div class={getClass(item)} onClick={(e) => click(item, e?.target)}>
                                        {item.name}
                                        {/*显示tip小红点*/}
                                        {/*{getTip(item)}*/}
                                    </div>
                                )
                            })
                        }
                    </div>
                    <span class="m-tabs-bar" style={barStyle.value}></span>
                </div>
            )
        }
    }
})
export default Tabs;
