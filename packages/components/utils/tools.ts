/*
 * @Author: Devin
 * @Date: 2022-06-16 18:40:26
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-16 19:40:42
 */
export function getMouseCoordinate(event?: MouseEvent) {
  const e: undefined | MouseEvent = event || window.event as MouseEvent;
  return { x: e?.clientX, y: e?.clientY };
}
