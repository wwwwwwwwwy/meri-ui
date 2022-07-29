<<<<<<< HEAD
/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, PropType, ref, watch, nextTick,} from 'vue';
import {Size} from '../../utils/types';
import {useCurrentElement} from "@vueuse/core";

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
        type: String as PropType<string>,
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

        const barStyle = ref({left: "0", width: "0"});


        // props
        const tabsProps = {
            class: [
                `m-tabs`,
                `m-tabs--${props.type}`,
                `m-tabs--${props.type}-${props.size}`
            ],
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

        // 获取slot
        function getSlot(item: any) {
            if (item?.renderSlot) {
                if (item?.renderSlot?.component) {
                    return (
                        <div
                            style={item?.renderSlot?.style}
                            class="m-tabs-renderSlot">
                            {item?.renderSlot?.component}
                        </div>
                    );
                }

                if (item?.renderSlot?.html) {
                    return (
                        <div
                            class="m-tabs-renderSlot"
                            style={item?.renderSlot?.style}
                            innerHTML={item?.renderSlot?.html}>
                        </div>
                    );
                }

            }
        }

        // 获取item getClass
        function getClass(item: any) {
            const classNames = ["m-tab"];

            // 如果是选中的
            if (props?.modelValue === item.id) {
                classNames.push("m-tab__active");
            }

            // 如果是禁用的
            if (item?.disabled) {
                classNames.push("m-tab__disabled");
            }

            if (item?.name.length > 4 || item?.renderSlot) {
                classNames.push("m-tabs-padding");
            }

            return classNames
        }

        // 获取style
        function getStyle() {
            return {width: props.itemWidth ? `${props.itemWidth}px` : ""}
        }


        // 初始化bar left
        void nextTick(() => {
            updateBarStyle();
        })

        //监听props.modelValue
        watch(() => props.modelValue, async (cb) => {
            await nextTick()
            updateBarStyle();
        })


        return () => {
            return (
                <div  {...tabsProps}>
                    <div class="m-tabs-content">
                        {
                            props.data.map((item: any, index: number) => {
                                return (
                                    <div class={getClass(item)}
                                         style={getStyle()}
                                         onClick={(e) => click(item, e?.target)}>
                                        {item.name}
                                        {getSlot(item)}
                                    </div>
                                )
                            })
                        }
                    </div>
                    <span class="m-tabs-bar" style={barStyle.value}></span>
                </div>
=======
/*
 * @Author: zhangxueting
 * @Date: 2022-05-09 09:27:22
 * @LastEditors: zhangxueting
 * @LastEditTime: 2022-07-19 13:55:01
 * @Description: 页签组件
 */
import { tSTypeReference } from '@babel/types'
import {
  defineComponent,
  h,
  ref,
  StyleValue,
  nextTick,
  watch
} from 'vue'
import { Item } from '../../utils/types'
import tabsProps from './TabsProps'

const Tabs = defineComponent({
  name: 'Tabs',
  props: tabsProps,
  emits: ['update:modelValue'],
  setup(props, { slots, attrs, emit }) {

    const blockStyle: StyleValue | any = ref(null)
    const blockRef = ref(null)
    const setRef = ref([])
    const activeIndex: any = ref(0)

    watch(activeIndex, () => {
      const width = setRef[activeIndex.value].clientWidth
      let left = width * activeIndex.value
      if (attrs.barWidth) left = left + (width - attrs.barWidth ) / 2
      let radiusLeft = '0'
      let radiusRight = '0'
      const widthFather = width * (props.items.length - 1)
      if (attrs.type === 'border' && left === 0) {
        radiusLeft = '4px'
      } else if (attrs.type === 'border' && widthFather === left) {
        radiusRight = '4px'
      }
      
      blockStyle.value = {
        width: (attrs.barWidth || width) + 'px',
        left: left + 'px',
        'border-top-left-radius': radiusLeft,
        'border-bottom-left-radius': radiusLeft,
        'border-top-right-radius': radiusRight,
        'border-bottom-right-radius': radiusRight
      }
    })

    const click = (item: Item) => {
      if (item.disabled) return
      emit('update:modelValue', item.id)
    };

    return () => {
      // 获取按钮是Icon 合适对应得Button
      const classNames = ['m-tabs']
      if (attrs.type === 'card') classNames.push('m-tabs--card')
      if (attrs.type === 'border') classNames.push('m-tabs--border')
      if (attrs.size === 'medium') classNames.push('m-tabs--medium')
      if (attrs.size === 'large') classNames.push('m-tabs--large')
      if (attrs.size === 'small') classNames.push('m-tabs--small')
      if (!attrs.type && attrs.size === 'medium') {
        const style_block = {
          width: (attrs.barWidth || '40') + 'px',
        }
        blockStyle.value = blockStyle.value && Object.assign(blockStyle.value, style_block)        
      }

      let style = {}
      if (attrs.width) {
        style = {
          '--width': attrs.width + 'px',
          '--box-sizing': 'border-box'
        }
      }

      const DomProps = {
        ...attrs,
        class: classNames,
        style
      }

      // 获取当前对象是否是选中的对象
      const hasOn = (item: Item) => {
        return props.modelValue === item.id
      }

      // 获取当前的样式
      const getStyle = (item: Item, index: number) => {
        
        const classNames = ['item']
        if (hasOn(item)) {
          nextTick(() => {
            activeIndex.value = index
          })

          classNames.push('on')
        }
        if (item.disabled) classNames.push('disabled')
        return classNames
      }
 
      return (
        
        <div {...DomProps}>
          <span
            class="m-tabs__block"
            ref={blockRef}
            style={blockStyle.value}
          ></span>
          {props.items.map((item, index) => {
            return (
              <div
                ref={(e) => setRef[index] = e}
                class={getStyle(item, index)}
                onClick={(e) => click(item)}>
                {item.name}
              </div>
>>>>>>> origin/zhangxueting
            )
          })}
        </div>
      )
    }
  },
})
<<<<<<< HEAD
export default Tabs;
=======
export default Tabs
>>>>>>> origin/zhangxueting
