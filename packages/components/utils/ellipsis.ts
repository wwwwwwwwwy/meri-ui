/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: Devin
 * @LastEditTime: 2022-08-03 15:22:07
 */
import { Directive, ref, watch } from 'vue';
import { getMouseCoordinate } from './tools';
import { useZIndex } from './z-index';

let EllipsisID: string = 'EllipsisID';
let isRemoveElement = true;
let scrollNode: HTMLElement[] = [];
let isOut = false; // 是否再延迟时间内移出元素
let overTime = 0;
let outTime = 0;
let overTimer: string | number | NodeJS.Timeout | undefined = undefined;
let outTimer: string | number | NodeJS.Timeout | undefined = undefined;
function clearTime() {
  outTime = 0;
  overTime = 0;
  clearTimeout(overTimer);
  clearTimeout(outTimer);
}
function clearEllipsis() {
  let box = document.querySelector('#' + EllipsisID);
  box?.remove();
}
const EllipsisOverFun: (...arg: any) => any = (e: MouseEvent, el: HTMLElement, binding: any) => {
  isOut = false;
  clearEllipsis();
  clearTime();
  isRemoveElement = true;
  // 获取鼠标进入元素的时间
  overTime = new Date().getTime();
  overTimer = setTimeout(() => {
    // 如果鼠标未离开，或者
    if (isOut) {
      return;
    }
    if (document.querySelector('#' + EllipsisID)) {
      document.querySelector('#' + EllipsisID)?.remove();
    }
    const Ellipsis: HTMLDivElement = document.createElement('div');
    Ellipsis.classList.add('ellipsis-title');
    Ellipsis.id = EllipsisID;
    const maxWidth = 500;
    const EllipsisWidth = el.scrollWidth > maxWidth ? maxWidth : el.scrollWidth;
    if (EllipsisWidth === 0) {
      return;
    }
    Ellipsis.style['max-width'] = `${EllipsisWidth}px`;

    // 设置元素位置
    // 根据鼠标移入位置判断浮层位于左侧还是右侧，避免遮挡
    if (window.innerWidth - e.clientX < maxWidth) {
      Ellipsis.style.right = `${window.innerWidth - e.clientX}px`;
    } else {
      Ellipsis.style.left = `${e.clientX + 20}px`;
    }
    // 根据鼠标移入位置判断浮层位于上方还是下方，避免遮挡
    if (window.innerHeight - e.clientY < 600) {
      Ellipsis.style.bottom = `${window.innerHeight - e.clientY}px`;
    } else {
      Ellipsis.style.top = `${e.clientY}px`;
    }
    // 设置元素内容
    Ellipsis.style['z-index'] = useZIndex().nextZIndex();
    Ellipsis.innerHTML = binding.value?.title || el.innerHTML;
    if (binding.value?.enterable == undefined || binding.value?.enterable) {
      Ellipsis.addEventListener('mouseover', () => {
        isRemoveElement = false;
      });
      Ellipsis.addEventListener('mouseout', () => {
        Ellipsis.remove();
      });
    }
    scrollNode = [];
    // 滚动时清除元素
    bindScrollEvent(el);
    document.querySelector('body')?.append(Ellipsis);
    clearTime();
  }, binding.value?.time || 300);
};
const EllipsisOutFun: (...arg: any) => any = (e: MouseEvent, binding) => {
  // 获取离开元素的时间
  outTime = new Date().getTime();
  if (outTime - overTime < 300) {
    clearTime();
  } else {
    outTimer = setTimeout(() => {
      if (isRemoveElement) {
        clearEllipsis();
        clearTime();
      }
    }, binding.value?.time || 300);
  }
};
// 当滚动事件触发后移除元素
function onScrollEvent() {
  clearEllipsis();
  unbindScrollEvent();
}
// 获取绑定元素的父级元素的滚动事件
function bindScrollEvent(e: HTMLElement) {
  if (scrollNode.length) return;
  let node = e;
  while (node.parentElement) {
    node = node.parentElement;
    node.addEventListener('scroll', onScrollEvent);
    scrollNode.push(node);
  }
}
function unbindScrollEvent() {
  for (const node of scrollNode) {
    node.removeEventListener('scroll', onScrollEvent);
  }
  scrollNode = [];
}
export const vEllipsis: Directive = {

  mounted(el, binding) {
    if (el.scrollWidth > el.offsetWidth || el.scrollHeight > el.offsetHeight) {
        el.addEventListener('mouseover', (e: MouseEvent) => {
        EllipsisOverFun(e, el, binding);
      });
      el.addEventListener('mouseout', (e: MouseEvent) => {
        EllipsisOutFun(e, binding);
      });
    }
  },
  updated(el, binding) {
    if (el.scrollWidth > el.offsetWidth || el.scrollHeight > el.offsetHeight) {
      el.addEventListener('mouseover', (e: MouseEvent) => {
        EllipsisOverFun(e, el, binding);
      });
      el.addEventListener('mouseout', (e: MouseEvent) => {
        EllipsisOutFun(e, binding);
      });
    }
  }
};
