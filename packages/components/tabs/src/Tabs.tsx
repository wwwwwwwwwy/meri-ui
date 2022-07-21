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
            )
          })}
        </div>
      )
    }
  },
})
export default Tabs
