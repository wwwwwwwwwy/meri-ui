---
index: 0
text: Tabs 单选
sidebarDepth: 2
---

# Tabs

<demo src="./test/demo.vue" langue="vue"  title="状态演示" desc="通过 `v-model` 控制组件的状态。">
</demo>


## API

### Attributes

| 名称                  | 类型   | 可选值 | 默认值 | 说明         |
| :-------------------- | :----- | :----- | :----- | :----------- |
| model-value / v-model | String | —      | []     | 选中的对象ID |
| items                 | Item[] | —      | []     | 选项集合     |

```
// 单个对象
export type Item = {
    id: string;
    name: string;
    disabled?: boolean;
}
```

### Events

| 名称              | 参数           | 说明               |
| :---------------- | :------------- | :----------------- |
| update:modelValue | (currentValue) | 绑定值被改变时触发 |