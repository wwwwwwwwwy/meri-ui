/*
 * @Author: Devin
 * @Date: 2022-06-20 17:58:43
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-08 17:04:38
 */
import { ExtractPropTypes, Prop, PropType } from "vue";
import { PositionEnum, PositionType } from "./type";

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
    type: String as PropType<PositionType>,
    default: PositionEnum.top,
  },
  width: String,
  visible: {
    type: Boolean,
    default: null,
  },
  padding: {
    type: String,
    default: "8px 12px",
  },
  spaceArrow: {
    type: Number,
    default: 10,
  },
  radius: {
    type: String,
    default: "8px",
  },
  isAlignment: {
    type: Boolean,
    default: false,
  },
  displayDirective: {
    type: String as PropType<"if" | "show">,
    default: "show",
  },
  beforeShow: Function,
  show: Function,
  beforeClose: Function,
  close: Function,
  zIndex: Number,
};

export type PopoverType = ExtractPropTypes<typeof commonProps>;
