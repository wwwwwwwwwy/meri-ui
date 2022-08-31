<template>
  <m-imageUpload :limit='3' :multiple='true' host='https://gapmdev.persagy.com/api/' action='https://gapmdev.persagy.com/api/upload/fms'
    accepts=".gjf,.jpeg,.jpe,.jpg,.png" @changList='changList' @change="change"></m-imageUpload>
 
  
</template>
 
<script lang="ts">
import { defineComponent, reactive } from 'vue'

export default defineComponent({
	setup() {
		const change = (file: any) => {
			console.log(file, 'file')
		}
		const changList = (arrs: Array<string>) => {
			console.log(arrs, 'urllist')
		}
		return { changList, change }
	}
})
</script>