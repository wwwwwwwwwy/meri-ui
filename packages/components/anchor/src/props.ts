/*
 * @Author: Devin
 * @Date: 2022-04-11 17:47:51
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-15 11:22:20
 */
export default {
  sections: { type: Array, default: () => [] }, //锚点的选择
  target: {
    type: String,
  }, // 滚动的对象，默认为document
  duration: { type: Number, default: 50 }, // 触发时间
  bound: { type: Number, default: 12 }, // 元素开始触发 anchor 的偏移量
  showRail: { type: Boolean, default: true }, // 是否展示侧面的轨道
  showBackground: { type: Boolean, default: false }, // 是否展示背景
  offset: { type: Number, default: 0 }, // 元素固定位置
  position: { type: String, default: "top" }, // 定位位置
  zIndex: { type: Number, default: 100 }, // z-index
  width: { type: String, default: "100%" }, // 元素宽度
  size: {
    type: String,
    default: "small",
  },
};
