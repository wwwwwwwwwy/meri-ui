import { PropType } from 'vue'

export enum SearchType {
  REAL = 'real',
  ENTER = 'enter'
}

const searchProps = {
  width: {
    type: String as PropType<string | number>
  },
  height: {
    type: String as PropType<string | number>,
    default: ''
  },
  placeholder: {
    type: String as PropType<string>,
    default: '搜索'
  },
  border: {
    type: Boolean as PropType<boolean>,
    default: true
  },
  disabled: {
    type: Boolean as PropType<boolean>,
    default: false
  },
  type: {
    type: String as PropType<SearchType>,
    default: SearchType.REAL
  },
  options: {
    type: Array as PropType<string[]>,
    default: () => []
  }
} as const

export default searchProps