---
index: 0
text: 上传文件 fileUpload
componentIndex: 1
sidebarDepth: 2
---

# 上传文件 fileUpload

头像可以用来代表人物或对象， 支持三种类型：图标、图片和字符

## 按钮上传

### 文件格式

<demo src="./test/accepts.vue" langue="vue"  title="文件格式" desc="可上传单个或多个文件，文件夹不可上传，其中上传文件类型可参考HTML标准">
</demo>

### 数量限制

<demo src="./test/limit.vue" langue="vue"  title="尺寸" desc="点击按钮上传时，可按住shift多选文件，选择数量超过剩余可以上传文件数量时，无法进行上传">
</demo>

### 文件大小限制

<demo src="./test/fileSize.vue" langue="vue"  title="尺寸" desc="点击按钮上传时，可按住shift多选文件，选择的文件体积大于限制体积是，文件在文件列表中展示，但是不会进行上传，列表中的状态为长传失败">
</demo>

### 自定义触发上传事件

<demo src="./test/dispatch.vue" langue="vue"  title="自定义触发上传事件" desc="上传文件的触发器支持自定义
">
</demo>

### 自定义样式

<demo src="./test/style.vue" langue="vue"  title="自定义样式" desc="上传文件的卡片高宽度可自定义，上传文件的布局排版可自定义
">
</demo>

### 尺寸

<demo src="./test/size.vue" langue="vue"  title="尺寸" desc="按钮上传的尺寸遵循按钮规范，则可以根据场景采用small、medium、large">
</demo>

### 禁用状态

<demo src="./test/disable.vue" langue="vue"  title="disabled禁用" desc="通过 disabled 属性，对上传文件控件实现禁用">
</demo>

## 拖拽上传

<demo src="./test/drag1.vue" langue="vue"  title="type属性" desc="通过 type 属性来显示不同的上传组件">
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


