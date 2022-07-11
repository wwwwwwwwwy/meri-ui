/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:09
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-11 17:14:38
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
  onSelect: {
    type: Function,
  },
  beforeShow: Function,
  show: Function,
  beforeClose: Function,
  close: Function,
  type: {
    type: String as PropType<"text" | "button">,
    default: "text",
  },
  text: String,
  emptyText: {
    type: String,
    default: "无数据",
  },
};
