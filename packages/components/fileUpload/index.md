---
index: 0
text: 上传文件 fileUpload
componentIndex: 1
sidebarDepth: 2
---

# 上传文件 fileUpload

头像可以用来代表人物或对象， 支持三种类型：图标、图片和字符

## 演示

### 大小

<demo src="./test/test.vue" langue="vue"  title="Demo演示" desc="图片上传
">
</demo>
### 拖拽上传相关

<demo src="./test/test1.vue" langue="vue"  title="Demo演示" desc="图片上传
">
</demo>

## API

### Attributes

| 名称     | 类型   | 可选值                                     | 默认值    | 说明                           |
| :------- | :----- | :----------------------------------------- | :-------- | :----------------------------- |
| host     | String | 无                       |   无   | 图片请求服务根地址             |
| action | String |  无                       |   无   | 图片上传请求的接口             |
| multiple    | Boolean | true/false              | false   |   上传是否可以选择多个               |
| accept  | String | 无             |  | 自定义文件类型               |
| limit | Number |  无                                          | 9       | 可上传文数 
| disabled    | Boolean | true/false              | false   |   是否禁用上传文件               |      
| width    | Number | 无            | 400   |   文件卡片宽度               |   
| height    | Number | 无            | 48   |   文件卡片高度               |     
| display    | String | row/column            | column  |   卡片排列               | 
| dropTitle    | String |无            | 无  |   拖拽区域文字               |    
| dropContent    | String |无            | 无  |   拖拽区域内容文字               |        
| dropWidth    | Number | 无            | 400   |   拖拽区域宽度               |  
| dropHeight    | Number | 无            | 400   |   拖拽区域高度               |     
        


### Events

| 名称    | 参数       | 说明                     |
| :------ | :--------- | :----------------------- |
|
| changList  | (list: Array) | 已上传成功或者删除后的一个回调 |


