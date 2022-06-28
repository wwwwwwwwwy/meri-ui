/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:09
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-28 18:14:56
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
  }
};
