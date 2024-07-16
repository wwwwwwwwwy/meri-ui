/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, nextTick, computed, ref, watch, inject} from 'vue';
import {useCurrentElement, useResizeObserver} from "@vueuse/core";
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from 'meri-icon';
import * as components from "meri-icon";
import {tabsProps} from "./tabsProps";

export default defineComponent({
    name: "tabsBorder",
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
                    ...props.style
                }
            }
        })


        // item点击事件
        const itemClick = (item: any, e: any) => {
            if (item.disabled) return;
            emit("change", item);
        }

        // 计算item的属性
        const itemAttr = (item: any, index: number) => {
            const attr: any = {
                class: ['m-tabs-item', item.class],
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
                attr.style.overflow = 'hidden';
                attr.style.textOverflow = 'ellipsis';
                attr.style.whiteSpace = 'nowrap';
            }

            return attr;
        }
        // 计算文本是否要溢出隐藏
        const textAttr = (item: any) => {
            const attr: any = {
                style: {}
            }
            // 是否自定义宽度
            if (props.itemWidth !== 'auto') {
                attr.style.overflow = 'hidden';
                attr.style.textOverflow = 'ellipsis';
                attr.style.whiteSpace = 'nowrap';
            }

            return attr;
        }
        // nav一些信息
        const navScrollConfig = ref<any>({
            width: 0,
            translateX: 0
        });
        // 滚动区域的可视宽度
		const navScrollRealWidth = ref<any>(0)
		// 滚动的页数
		const initScrollCeil = ref<any>(0)

        //  检查是否需要显示触发器 是否溢出
        const overflowScroll = () => {
            const navScroll: HTMLElement = el.value.querySelector('.m-tabs-scroll') as HTMLElement;

            // 元素是否溢出
            const isOverflow = (e: HTMLElement) => {
                navScrollConfig.value.width = e.scrollWidth;
                navScrollRealWidth.value = navScroll.offsetWidth
                return e.scrollWidth > e.clientWidth
            }

            // 监听元素变化
            useResizeObserver(navScroll, (entries) => {
                isOverflow(navScroll) ? visibleTrigger.value = true : visibleTrigger.value = false;
                if(props.scrollPosition==='start'){
                    iconClick('left')
                }else if(props.scrollPosition==='end'){
                    iconClick('right')
                }
            })

        }

        const iconClick = (type: string) => {
			// 滚动可视区占整体的份数
			const ceilNum = Math.ceil(navScrollConfig.value.width/navScrollRealWidth.value)
			// 可滚动的总长度
			const diffVal = navScrollConfig.value.width - navScrollRealWidth.value
			if (type === 'right') {
				initScrollCeil.value ++
				initScrollCeil.value = initScrollCeil.value >=  ceilNum ? ceilNum : initScrollCeil.value
			} else {
				initScrollCeil.value --
				initScrollCeil.value = 0 >= initScrollCeil.value ? 0 : initScrollCeil.value
				
			}
			const scrollX =  initScrollCeil.value*navScrollRealWidth.value > diffVal ? -diffVal : -initScrollCeil.value*navScrollRealWidth.value
			navScrollConfig.value.translateX = scrollX
		}

        // 监听值变化
        watch(() => valueId.value, async (cb) => {
            await nextTick()
        })


        watch(() => props.data, async (cb) => {
            overflowScroll()
        })

        // next
        void nextTick(() => {
            overflowScroll();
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

            // 获取前置插槽
			const getRenderPreSlot = (item: any) => {
				if (item?.renderPreSlot?.iconName) {
					
					const CurrenIcon = components[item?.renderPreSlot?.iconName];
					let iconColor = item?.renderPreSlot.iconColor || ''
					return (
						<CurrenIcon 
							style={item?.renderPreSlot?.style} 
							class='m-tabs-pre-slot'
							size={item?.renderPreSlot.iconSize || 16}
							color={valueId.value === item?.id ? `var(--blue-500)` : iconColor}></CurrenIcon>
					)
				}

				if (item?.renderPreSlot?.html) {
					return (<div class='m-tabs-pre-slot' style={item?.renderPreSlot?.style}
								 innerHTML={item?.renderPreSlot?.html}></div>)
				}

				if (item?.renderPreSlot?.component) {
					return (
						<div class='m-tabs-pre-slot' style={item?.renderPreSlot?.style}>
							{item?.renderPreSlot?.component}
						</div>)
				}
				return null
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
                                                {getRenderPreSlot(item)}
                                                {slots[item.slotName]?.({item, index}) || 
                                                <span class="m-tabs-name" {...textAttr(item)}>
                                                    {item.name}
                                                </span>}
												{getRenderSlot(item)}
                                            </li>
                                        )
                                    })

                                }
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
                                    class={`icon icon-arrow-right ${-(navScrollConfig.value.width - navScrollRealWidth.value)  === navScrollConfig.value.translateX ? '' : 'clickable'}`}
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
