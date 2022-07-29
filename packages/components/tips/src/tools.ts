import { getViewArea, widthOrHeightOutOfRange } from "../../../components/utils/tools";
import { PositionEnum, PositionType, PosiType } from "./type";
const ViewArea = getViewArea();
export const placementBottom = (
  trigger: HTMLElement,
  returnPlacement: PositionType,
  position: PosiType,
  contentAttribute: { width: number; height: number },
): PositionType => {
  if (!widthOrHeightOutOfRange("height", trigger)) {
  } else {
    if (position.y + contentAttribute.height > ViewArea.height) {
      returnPlacement = PositionEnum.bottom;
    }
  }
  return returnPlacement;
};
export const placementBottomEnd = (
  trigger: HTMLElement,
  returnPlacement: PositionType,
  position: PosiType,
  contentAttribute: { width: number; height: number },
): PositionType => {
  if (!widthOrHeightOutOfRange("height", trigger)) {
  } else {
    if (position.y + contentAttribute.height > ViewArea.height) {
      returnPlacement = PositionEnum.bottomEnd;
    }
  }
  if(!widthOrHeightOutOfRange("width", trigger)){
    if (position.x - contentAttribute.width < 0) {
      returnPlacement = PositionEnum.bottomEnd;
    }
  }
  return returnPlacement;
};
export const placementBottomStart = (
  trigger: HTMLElement,
  returnPlacement: PositionType,
  position: PosiType,
  contentAttribute: { width: number; height: number },
  placement: PositionType
): PositionType => {
  if (!widthOrHeightOutOfRange("height", trigger)) {
  } else {
    if (position.y + contentAttribute.height > ViewArea.height) {
      returnPlacement = PositionEnum.bottomStart;
    }
  }
  return returnPlacement;
};

export const placementTop = (
  trigger: HTMLElement,
  returnPlacement: PositionType,
  position: PosiType,
  contentAttribute: { width: number; height: number },
  placement: PositionType
): PositionType => {
  // 如果是top，判断是否大于一半
  if (widthOrHeightOutOfRange("height", trigger)) {
  } else {
    if (position.y - contentAttribute.height < 0) {
      returnPlacement = PositionEnum[returnPlacement];
    }
  }
  return returnPlacement;
};
