/*
 * @Author: Devin
 * @Date: 2022-04-11 17:47:51
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-15 10:25:54
 */
export default {
  sections: { type: Array, default: () => [] },
  target: {
    type: String,
  },
  duration: { type: Number, default: 50 },
  bound: { type: Number, default: 12 },
  showRail: { type: Boolean, default: true },
  showBackground: { type: Boolean, default: false },
  offset: { type: Number, default: 0 },
  position: { type: String, default: "top" },
  zIndex: { type: Number, default: 100 },
  width: { type: String, default: "100%" },
  size: {
    type: String,
    default: "small",
  },
};
