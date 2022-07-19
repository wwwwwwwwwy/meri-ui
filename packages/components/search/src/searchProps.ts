import { Flow } from './../../utils/types';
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
  placement: {
    type: String as PropType<Flow | undefined>,
    default: undefined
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
  label: {
    type: String as PropType<string>,
    default: 'label'
  },
  suggestions: {
    type: Array as PropType<Record<string, any>[]>,
    default: () => []
  },
  triggerOnFocus: {
    type: Boolean as PropType<boolean>,
    default: true
  }
} as const

export default searchProps