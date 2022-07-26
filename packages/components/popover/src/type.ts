/*
 * @Author: guoxiaohuan
 * @Date: 2022-07-22 12:41:14
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-22 12:41:30
 * @Description: 
 */
export interface PopPositionType {
    left?: string;
    top?: string;
    right?: string;
    bottom?: string;
  }
  
  export interface PosiType {
    x: number;
    y: number;
  }
  
  export type PositionType =
    | "top-start"
    | "top"
    | "top-end"
    | "right-start"
    | "right"
    | "right-end"
    | "bottom-start"
    | "bottom"
    | "bottom-end"
    | "left-start"
    | "left"
    | "left-end";
  export enum PositionEnum {
    topStart = "top-start",
    top = "top",
    topEnd = "top-end",
    rightStart = "right-start",
    right = "right",
    rightEnd = "right-end",
    bottomStart = "top-start",
    bottom = "bottom",
    bottomEnd = "bottom-start",
    leftStart = "left-end",
    left = "left",
    leftEnd = "left-end",
  }
  