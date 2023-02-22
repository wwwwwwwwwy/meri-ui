/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, nextTick, PropType, reactive, ref, watch} from 'vue';
import {Size} from '../../utils/types';
import {useCurrentElement} from "@vueuse/core";
import Left from './left';
import Right from './right';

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
    //宽度
    itemWidth: {
        type: [String, Number],
    },
    // 选中的值
    modelValue: {
        type: String as PropType<string>,
        default: null
    },
    // 当前的选项
    data: {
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

        const attr = reactive({
            class: [
                'm-tabs',
                `m-tabs-${props.type}`,
                `m-tabs--${props.type}-${props.size}`,
            ]
        })

        const barStyle = ref<any>({'--bar-transform': "translateX(0)", '--bar-width': "0"});

        // 获取bar样式
        const updateBarStyle = () => {
            const active: HTMLElement = el.value.querySelector('.m-tabs-item--active') as HTMLElement;

            const activeRect = active.getBoundingClientRect()

            const elRect = el.value.getBoundingClientRect();

            barStyle.value['--bar-width'] = `${active.clientWidth - 8}px`;

            const x = activeRect.left - elRect.left + 4;

            barStyle.value['--bar-transform'] = `translateX(${x}px)`;
        }

        // 点击事件
        const click = (item: any, e: any) => {
            if (item.disabled) return;
            emit("update:modelValue", item.id);
            emit("change", item, e);
        }

        // 触发点击事件
        const triggerClick = () => {

        }

        watch(() => props.modelValue, async (cb) => {
            await nextTick()
            updateBarStyle();
        })

        void nextTick(() => {
            updateBarStyle();
        })


        return () => {
            const getBody = () => {

                // line
                if (props.type === 'line') {
                    const getItemAttr = (item: any, index: number) => {
                        const attr = {
                            class: ['m-tabs-item'],
                            'data-index': index,
                            onClick: (e: any) => click(item, e)
                        }

                        // 是否激活
                        if (props.modelValue === item?.id) {
                            attr.class.push('m-tabs-item--active')
                        }

                        // 是否禁用
                        if (item.disabled) {
                            attr.class.push('m-tabs-item--disabled')
                        }

                        return attr;
                    }

                    return (
                        // @ts-ignore
                        <>
                            <ul class="m-tabs-body ">
                                {
                                    props.data.map((item: any, index: number) => {
                                        return (
                                            <li {...getItemAttr(item, index)} >
                                                <span class="m-tabs-item--name">{item.name}</span>
                                                <div class="m-tabs-item--slot"></div>
                                            </li>
                                        )
                                    })
                                }
                            </ul>
                            <div class="m-tabs-trigger">
                                <div class="left" onClick={triggerClick}>
                                    <Left/>
                                </div>
                                <div class="right" onClick={triggerClick}>
                                    <Right/>
                                </div>
                            </div>
                            <div class="m-tabs-bar" style={barStyle.value}></div>
                        </>
                    )
                }
            }


            return (
                <div {...attr}>
                    {getBody()}
                </div>
            )
        }
    }
})
export default Tabs;
