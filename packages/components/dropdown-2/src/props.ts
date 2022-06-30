/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:09
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-30 10:30:14
 */
import { PropType } from "vue";

export default {
  animated: {
    type: Boolean,
    default: true,
  },

  options: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  onSelect:{
    type:Function
  },
  beforeShow: Function,
  show: Function,
  beforeClose: Function,
  close: Function,
};
