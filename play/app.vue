<template>
	<div>
	  <m-modal type="error" class="confirmModal" :visible="true" :title="'上传后以excel中的能耗模型为准，所有项目必须重新绑定负载与分项的关系，请谨慎操作'">
		<template #content>
		  <div>
			12312312312
			<m-input v-model="data.inputValue"> </m-input>
		  </div>
		</template>
		<template #footer>
		  <div>
			<div class="footers">
			  <m-button type="default">取消</m-button>
			  <m-button type="primary">确认上传</m-button>
			</div>
		  </div>
		</template>
	  </m-modal>
	</div>
  </template>
  
  <script setup>
  import { reactive } from 'vue';
  const data = reactive({
	inputValue: ''
  })
  </script>
  
  <style lang="less" scoped>
  
  </style>
  