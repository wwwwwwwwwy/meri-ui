import { defineComponent, h, ref, computed, watch, reactive, Teleport, Transition } from 'vue';
import { templateRef, useEventListener } from '@vueuse/core'
import { IconMeriActionSearch, IconMeriComponentCancel } from "meri-icon";
import searchProps, { SearchType } from './searchProps'
import { usePopupStyle } from '../../select/src/usePopupStyle'
import Option from './Option';
import { debounce, escapeRegExp } from 'lodash';

// 计算文本长度用
let canvasEl = document.createElement('canvas')
let ctx = canvasEl.getContext('2d')


const Search = defineComponent({
  name: 'Search',
  props: searchProps,
  emits: ['input', 'change', 'enter', 'focus', 'blur', 'select'],
  components: { IconMeriActionSearch, IconMeriComponentCancel, Option },
  setup(props, { slots, attrs, emit }) {
    // input ref
    const inputRef = templateRef<HTMLElement>('input')
    const containerRef = templateRef<HTMLElement>('container', null)

    const containerClassNames = ref(new Set(['m-search']))
    // 输入框值
    const modelValue = ref('')
    // 前置省略号
    const showEllipsis = ref(false)
    // 外框大小
    const containerStyles = reactive({
      width: '',
      height: ''
    })
    // 省略号背景
    const ellipsisStyles = reactive({ background: '#fff' })
    // 展开状态
    const open = ref(true)
    // 选择项
    const lists = ref(new Set([]))
    const hasClear = computed(() => !!modelValue.value?.length)
    if (!props.border) containerClassNames.value.add('no-border')
    if (props.disabled) containerClassNames.value.add('disabled')

    const normalizeAttr = (attr: string | number) => {
      return `${attr}`.includes('px') ? `${attr}` : `${attr}px`
    }
    if (props.width) {
      containerStyles.width = normalizeAttr(props.width)
    }
    if (props.height) {
      containerStyles.height = normalizeAttr(props.height)
    }
    /**
     * 获取元素css
    */
    const getElStyles = (el: HTMLElement, prop?: string) => {
      if (!el) return {}
      return prop ? window.getComputedStyle(el, null)[prop] : window.getComputedStyle(el, null)
    }
    /**
     * 计算文字长度
    */
    const calcWordLength = (word: string, el: HTMLElement, fn: (w: number) => void) => {
      const { fontSize, fontFamily } = getElStyles(el)
      if (ctx) {
        ctx.font = `${fontSize} ${fontFamily}`
        let width = ctx.measureText(word).width
        fn(width)
      }
    }
    /**
     * 计算显示省略号
    */
    const setEllipsis = () => {
      if (!props.width) return
      const contWidth = parseInt(props.width + '') - 50
      calcWordLength(modelValue.value, inputRef.value, (width: number) => {
        showEllipsis.value = width > contWidth
        ellipsisStyles.background = getElStyles(inputRef.value, 'backgroundColor')
      })
    }
    /**
     * 自动扩宽input宽度
    */
    const autoContainerWidth = () => {
      if (props.border || props.width) return
      calcWordLength(modelValue.value, inputRef.value, (width) => {
        if ((width + 74) > 200) {
          containerStyles.width = `${width + 74}px`
        } else {
          containerStyles.width = ''
        }
      })
    }

    watch(modelValue, () => {
      setEllipsis()
      autoContainerWidth()
    })
    // input 事件监听
    const onInput = debounce((ev: Event) => {
      const val = (ev.target as any).value
      modelValue.value = val
      if (props.type === SearchType.REAL) {
        emit('input', val)
        emit('change', val)
      }
    }, 50)
    const onFocus = (ev: Event) => {
      containerClassNames.value.add('focus')
      open.value = true
      emit('focus')
    }
    const onBlur = (ev: Event) => {
      containerClassNames.value.delete('focus')
      emit('blur')
    }
    const onKeyup = (ev: KeyboardEvent) => {
      if (ev.keyCode === 13 && props.type === SearchType.ENTER) emit('enter', modelValue.value)
    }
    // input 输入框属性
    const inputAttrs = {
      placeholder: props.placeholder,
      onInput,
      onKeyup,
      onFocus,
      onBlur,
    }
    // 清空
    const clearInp = () => {
      modelValue.value = ''
    }

    const { windowStyle } = usePopupStyle(containerRef, { topOffset: 10, align: props.placement })
    
    const normalizeListItem = (item:Record<string, any>) => {
      const keyword = modelValue.value.trim()
			if (keyword === '') {
				return item[props.label]
			}
			const Reg = new RegExp(escapeRegExp(keyword), 'gi')
      return item[props.label].replace(Reg, `<span style="color:var(--primary-color)">$&</span>`)
    }

    const onClickSuggest = (item:any) => {
      modelValue.value = item[props.label]
      open.value = false
      emit('select', item)
    }

    const render = () => {
      const input = <input ref="input" type="text" value={modelValue.value} {...inputAttrs} />

      const ellipsis = showEllipsis.value ? <span class={'m-search-ellipsis'} style={ellipsisStyles}>...</span> : null

      const searchIcon = <span class={'m-search-icon search'}><IconMeriActionSearch size={16} /></span>

      const clearIcon = hasClear.value ? <span class={'m-search-icon clear'} onClick={clearInp}><IconMeriComponentCancel size={16} hoverColor={'#0091FF'} /></span> : null
      
      const popup = (
        <Teleport to="body">
          <div style={{...windowStyle}}>
            <Transition name="zoom-in-top">
              {open.value ? (
                <div ref="popup" class="m-search-suggestion">
                  <ul class="m-search-suggestion-wrap" data-empty={!props.suggestions.length}>
                    {...props.suggestions.map(item => {
                      return slots.default ? <li class={'m-search-suggestion-item'} onClick={() => onClickSuggest(item)}>{slots.default(item)}</li> :  <li class={'m-search-suggestion-item'} innerHTML={normalizeListItem(item)} />
                    })} 
                  </ul>
                </div>
              ) : null}
            </Transition>
          </div>
        </Teleport>
      )

      return (
        <div ref="container" class={Array.from(containerClassNames.value)} style={containerStyles}>
          {searchIcon}
          {input}
          {ellipsis}
          {clearIcon}
          {popup}
        </div>
      )
    }
    return { render }

  },
  render() {
    return this.render()
  }
})

export default Search
