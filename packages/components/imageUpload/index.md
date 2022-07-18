---
index: 0
text: 上传图片 imageUpload
sidebarDepth: 2
---

# 上传图片 imageUpload

头像可以用来代表人物或对象， 支持三种类型：图标、图片和字符

## 演示

### 大小

<demo src="./test/test.vue" langue="vue"  title="Demo演示" desc="图片上传
">
</demo>

## API

### Attributes

| 名称     | 类型   | 可选值                                     | 默认值    | 说明                           |
| :------- | :----- | :----------------------------------------- | :-------- | :----------------------------- |
| host     | String | 无                       |   无   | 图片请求服务根地址             |
| action | String |  无                       |   无   | 图片上传请求的接口             |
| multiple    | Boolean | true/false              | false   |   上传是否可以选择多个               |
| accept  | String | 无             | ".gjf,.jpeg,.jpe,.jpg,.png" | 可接受文件类型               |
| limit | Number |  无                                          | 9       | 可上传文件数                 |


### Events

| 名称    | 参数       | 说明                     |
| :------ | :--------- | :----------------------- |
| chang  | (e: Event) | 上传图片的回调 |
| changList  | (list: Array) | 已上传成功或者删除后的一个回调 |


