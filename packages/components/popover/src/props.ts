/*
 * @Author: Devin
 * @Date: 2022-06-20 17:58:43
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-27 20:44:12
 */
import { PropType } from "vue";

export const commonProps = {
  content: {
    type: String,
  },
  trigger: {
    type: String as PropType<"hover" | "click" | "manual">,
    default: "hover",
  },
  disabled: Boolean,
  showArrow: {
    type: Boolean,
    default: true,
  },
  placement: {
    type: String,
    default: "top",
  },
  width: String,
};
