---
index: 0
text: 开关 Switch
sidebarDepth: 2
---
# 开关Switch

### 基础用法

绑定 `v-model`到一个`string`类型的变量（`checked`或`uncheck`）

<demo>
<template #source>
  <m-switch></m-switch>
  <m-switch loading></m-switch>
  <m-switch size="small"></m-switch>
  <m-switch size="small" loading></m-switch>
</template>

```tsx
setup() {
// 关
const valueSwitch1 = ref("uncheck");
// 开
const valueSwitch2 = ref("checked");

// loading - 切换成功
const status1 = reactive({
value: 'uncheck',
loading: false,
})
    
const beforeChange1 = () => {
status1.loading = true;
return new Promise((resolve) => {
setTimeout(() => {
status1.loading = false
console.log("切换成功");
return resolve(true)
}, 2000)
})
}

// loading - 切换失败
const status2 = reactive({
    value: 'uncheck',
    loading: false,
})
const beforeChange2 = () => {
status2.loading = true;
return new Promise((_,reject) => {
setTimeout(() => {
status2.loading = false
console.log("切换失败");
return reject(new Error('Error'))
}, 2000)
})
}

return () => (
<div>
<div>
  <m-switch v-model={valueSwitch1.value}></m-switch>
  <m-switch v-model={valueSwitch2.value}></m-switch>
  <m-switch
      v-model={status1.value}
      loading={status1.loading}
      before-change={beforeChange1}
  ></m-switch>
  <m-switch
      v-model={status2.value}
      loading={status2.loading}
      before-change={beforeChange2}
  ></m-switch>
</div>
</div>
)
}
```

</demo>