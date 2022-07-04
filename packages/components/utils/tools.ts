/*
 * @Author: Devin
 * @Date: 2022-06-16 18:40:26
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-04 11:06:45
 */
export function getMouseCoordinate(event?: MouseEvent) {
  const e: undefined | MouseEvent = event || (window.event as MouseEvent);
  return { x: e?.clientX, y: e?.clientY };
}
const nodeName = ["HTML", "#document", undefined];
// 获取元素的绝对位置
export function getRelativePosition(element: HTMLElement) {
  let acturalLeft = element.offsetLeft;
  let acturalTop = element.offsetTop;
  let offsetElement: any = element.offsetParent;
  let nodeElement: any = element.parentNode;
  let scrollLeft = element.scrollLeft;
  let scrollTop = element.scrollTop;
  while (offsetElement) {
    acturalLeft += offsetElement.offsetLeft;
    acturalTop += offsetElement.offsetTop;
    offsetElement = offsetElement.offsetParent;
  }
  while (nodeElement) {
    if (nodeName.indexOf(nodeElement.nodeName) === -1) {
      scrollLeft =
        scrollLeft + (nodeElement.scrollLeft ? nodeElement.scrollLeft : 0);
      scrollTop =
        scrollTop + (nodeElement.scrollTop ? nodeElement.scrollTop : 0);
    }
    nodeElement = nodeElement.parentNode;
  }
  return {
    x: acturalLeft - scrollLeft,
    y: acturalTop - scrollTop,
  };
}
// 获取浏览器窗口的宽和高
export function getViewArea(){
  if(document.compatMode == 'BackCompat'){
    // 怪异模式
    return {
      width: document.body.clientWidth,
      height: document.body.clientHeight,
    }
  }else{
    return {
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight,
    }
  }
}