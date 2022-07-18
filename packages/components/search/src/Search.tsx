import { defineComponent, h, ref, computed, nextTick, PropType, reactive } from 'vue';
import { templateRef, useEventListener } from '@vueuse/core'
import { Item } from '../../utils/types';
import MInput from '../../input';

enum Size {
  XS = 'XS',
  S = 'S',
  M = 'M',
  L = 'L',
  XL = 'XL',
}

const searchProps = {
  width: {
    type: String as PropType<string | number>,
    default: '240px'
  },
  height: {
    type: String as PropType<string | number>,
    default: '32px'
  },
  disabled: {
    type: Boolean as PropType<boolean>,
    default: false
  },
  options: {
    type: Array as PropType<Item[]>,
    default: () => []
  }
} as const

const Search = defineComponent({
  name: 'Search',
  props: searchProps,
  emits: ['change'],
  setup(props, { slots, attrs, emit }) {
    const minput = templateRef<HTMLElement>('minput')
    const containerClassNames = ref(new Set(['m-search']))
    const modelValue = ref('')
    const styles = reactive({
      width: '',
      height: ''
    })
    // const normalizeAttr = (attr: string | number) => {
    //   return `${attr}`.includes('px') ? `${attr}` : `${attr}px`
    // }
    // styles.width = normalizeAttr(props.width)
    // styles.height = normalizeAttr(props.height)


    const onUpdateModelValue = (val: string) => {
      modelValue.value = val
      emit('change', val)
    }

    return () => (
      <div class={Array.from(containerClassNames.value)}>
        <MInput
          ref="minput"
          style={styles}
          size={Size.S}
          clearable={true}
          modelValue={modelValue.value}
          disabled={props.disabled}
          placeholder="搜索"
          onUpdate:modelValue={onUpdateModelValue}
          prefixIcon="IconMeriActionSearch"
        />
      </div>
    )
  }
})

export default Search
