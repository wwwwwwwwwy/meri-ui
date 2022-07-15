---
index: 0
text: Anchor 锚点
sidebarDepth: 2
---
# 锚点 Anchor
永远照亮前方的灯塔。

## 基础用法

<demo src="./test/default.vue" langue="vue" >
</demo>


## 固定位置

<demo src="./test/guding.vue" langue="vue" >
</demo>

## 显示背景

<demo src="./test/Bg.vue" langue="vue" >
</demo>

## 取消侧面的轨道

<demo src="./test/norail.vue" langue="vue" >
</demo>


## 滚动到

<demo src="./test/gundongdao.vue" langue="vue" >
</demo>

## API

### Anchor Props

| **名称** | **类型** | **可选值**                                                   | **默认值**                    | **说明**     |
| -------- | -------- | ------------------------------------------------------------ | ----------------------------- | ------------ |
| color    | string   | -                                                            | -                             | 设置字体颜色 |
| bg-color | string   | -                                                            | 默认取字体颜色并设置透明为0.2 | 设置背景颜色 |
| size     | string   | `small` | `large`                                            | `small`                       | 尺寸         |
| type     | string   | `processing` | `canceled` | `completed` | `rejected` | `error` | -                             | 类型         |
| dot      | boolean  | `true`| `false`                                              | `false`                       |              |
| icon     | string   | -                                                            | -                             | 图标         |
