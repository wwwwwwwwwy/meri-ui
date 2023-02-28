/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, nextTick, computed, ref, watch, inject} from 'vue';
import {useCurrentElement, useResizeObserver} from "@vueuse/core";
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from 'meri-icon';
import {tabsProps} from "./tabsProps";

export default defineComponent({
    name: "tabsSegment",
    props: tabsProps,
    emits: ["update:modelValue", "change"],

    setup(props, {slots, attrs, emit}) {


        // 当前组件
        const el = useCurrentElement();

        // valueId
        const valueId: any = inject('valueId');

        // 是否显示触发器
        const visibleTrigger = ref(false);

        // bar样式
        const barStyle = ref<any>({'--bar-transform': "translateX(0)", '--bar-width': "0", '--bar-padding': '0 2px'});


        // 计算tabs的class
        const tabsAttr = computed(() => {
            return {
                class: [
                    'm-tabs',
                    `m-tabs-${props.type}`,
                    `m-tabs-${props.type}--${props.size}`,
                    visibleTrigger.value ? `visible-trigger` : ''
                ],
                style: {
                    ...barStyle.value,
                    ...props.style
                }
            }
        })


        // 设置 bar 样式
        const setBarStyle = () => {
            const active: HTMLElement = el.value.querySelector('.m-tabs-item--active') as HTMLElement;

            const index = Number(active.getAttribute("data-index"));

            const activeRect = active.getBoundingClientRect()

            const listDom = el.value.querySelector('.m-tabs-list') as HTMLElement;

            const listRect = listDom.getBoundingClientRect();

            let x = 0;

            barStyle.value['--bar-width'] = `${active.clientWidth}px`;
            x = Math.ceil(activeRect.left - listRect.left);

            barStyle.value['--bar-transform'] = `translateX(${x}px)`;

            if (index === 0) {
                barStyle.value['--bar-padding'] = "0  2px 0  0"
            }

            if (index == props.data.length - 1) {
                barStyle.value['--bar-padding'] = "0  0 0  2px"
            }

        }


        // item点击事件
        const itemClick = (item: any, e: any) => {
            if (item.disabled) return;
            emit("change", item);
        }

        // 计算item的属性
        const itemAttr = (item: any, index: number) => {
            const attr: any = {
                class: ['m-tabs-item'],
                'data-index': index,
                onClick: (e: any) => itemClick(item, e),
                style: {
                    width: null
                }
            }

            // 是否激活
            if (valueId.value === item?.id) {
                attr.class.push('m-tabs-item--active')
            }

            // 是否禁用
            if (item.disabled) {
                attr.class.push('m-tabs-item--disabled')
            }

            // 是否自定义宽度
            if (props.itemWidth !== 'auto') {
                attr.style.width = props.itemWidth + 'px' as any;
            }

            return attr;
        }

        // nav一些信息
        const navScrollConfig = ref<any>({
            width: 0,
            translateX: 0
        });

        //  检查是否需要显示触发器 是否溢出
        const overflowScroll = () => {
            const navScroll: HTMLElement = el.value.querySelector('.m-tabs-scroll') as HTMLElement;

            // 元素是否溢出
            const isOverflow = (e: HTMLElement) => {
                navScrollConfig.value.width = e.scrollWidth;
                return e.scrollWidth > e.clientWidth
            }

            // 监听元素变化
            useResizeObserver(navScroll, (entries) => {
                isOverflow(navScroll) ? visibleTrigger.value = true : visibleTrigger.value = false;
                setBarStyle();
            })

        }

        const iconClick = (type: string) => {
            if (type === 'right') {
                navScrollConfig.value.translateX = -((navScrollConfig.value.width / 2));
            } else {
                navScrollConfig.value.translateX = 0;
            }
        }

        // 监听值变化
        watch(() => valueId.value, async (cb) => {
            await nextTick()
            setBarStyle();
        })

        // next
        void nextTick(() => {
            overflowScroll();
            setBarStyle();
        })


        return () => {

            // 获取插槽
            const getRenderSlot = (item: any) => {
                if (item?.renderSlot?.component) {
                    return (
                        <div class="m-tabs-slot" style={item?.renderSlot?.style}>
                            {item?.renderSlot?.component}
                        </div>)
                }

                if (item?.renderSlot?.html) {
                    return (<div class="m-tabs-slot" style={item?.renderSlot?.style}
                                 innerHTML={item?.renderSlot?.html}></div>)
                }

                return null;
            }

            return (
                <div {...tabsAttr.value}>
                    <div class="m-tabs-body">
                        <div class="m-tabs-scroll">
                            <ul class="m-tabs-list"
                                style={`transform: translateX(${navScrollConfig.value.translateX}px)`}>
                                {
                                    props.data.map((item: any, index: number) => {
                                        return (
                                            <li {...itemAttr(item, index)}>
                                                <span class="m-tabs-name">{item.name}</span>
                                                {getRenderSlot(item)}
                                            </li>
                                        )
                                    })
                                }
                                <div class="m-tabs-bar"></div>
                            </ul>
                        </div>
                        {
                            visibleTrigger.value ? <div class="m-tabs-trigger">
                                <span
                                    class={`icon icon-arrow-left ${navScrollConfig.value.translateX < 0 ? 'clickable' : ''}`}
                                    onClick={() => iconClick('left')}>
                                    <IconMeriComponentArrowLeft/>
                                </span>
                                <span
                                    class={`icon icon-arrow-right ${-((navScrollConfig.value.width / 2)) === navScrollConfig.value.translateX ? '' : 'clickable'}`}
                                    onClick={() => iconClick('right')}>
                                    <IconMeriComponentArrowRight/>
                                </span>
                            </div> : ''
                        }
                    </div>
                </div>
            )
        }
    }
})
