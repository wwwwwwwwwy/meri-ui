---
index: 0
text: 复选框 Checkbox
sidebarDepth: 2
---

# 复选框 Checkbox

常用的操作按钮

## 演示

### modelValue 状态

<demo>
<template #source>
  <m-checkbox modelValue='checked'>选中</m-checkbox>
  <m-checkbox modelValue='uncheck'>未选中</m-checkbox>
  <m-checkbox modelValue='notNull'>部分勾选</m-checkbox>
</template>


通过 `state` 等于checked、uncheck、notNull 来控制Checkbox的状态。
  

```vue
 <template>
  <m-checkbox modelValue='checked'>选中</m-checkbox>
  <m-checkbox modelValue='uncheck'>未选中</m-checkbox>
  <m-checkbox modelValue='notNull'>部分勾选</m-checkbox>
</template>
 ```

</demo>

### Disable 类型

<demo>
<template #source>
  <m-checkbox modelValue='checked' disabled>选中</m-checkbox>
  <m-checkbox modelValue='uncheck' disabled="true">未选中</m-checkbox>
  <m-checkbox modelValue='notNull' disabled="true">部分勾选</m-checkbox>
  <m-checkbox modelValue='checked'>选中</m-checkbox>
</template>


通过 `Disable` 控制Checkbox的状态。
  

```vue
 <template>
  <m-checkbox modelValue='checked' disabled>选中</m-checkbox>
  <m-checkbox modelValue='uncheck' disabled="true">未选中</m-checkbox>
  <m-checkbox modelValue='notNull' disabled="true">部分勾选</m-checkbox>
  <m-checkbox modelValue='checked'>选中</m-checkbox>
</template>
 ```

</demo>

### v-model 类型

<demo>
<template #source>
  <div>
    <m-checkbox v-model="value">checkbox</m-checkbox>
    <m-checkbox v-model="value">checkbox1</m-checkbox>
  </div>
</template>





通过 `v-model` 控制组件的状态 template 写法。
  

```vue
<template>
  <m-checkbox v-model="value">checkbox</m-checkbox>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    let value = ref("checked");
    const click = (state: string, e: Event) => {
      value.value = state;
    };
    return { value };
  },
});
</script>
 ```

</demo>


## API

### Attributes

| 名称 | 类型   | 可选值                                   | 默认值  | 说明     |
| :--- | :----- | :--------------------------------------- | :------ | :------- |
| size | String | large / medium / small                   | medium  | 按钮大小 |
| type | String | default / primary / error / link /  text | default | 按钮类型 |

### Events

| 名称    | 参数       | 说明         |
| :------ | :--------- | :----------- |
| onClick | (e: Event) | 按钮点击回调 |
