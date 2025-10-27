<template>
	<m-button type="primary" @click="openSuccessTitle">支持传递标题</m-button>

  <div v-for="item in list" :key="item.title">
    <m-button type="primary" @click="deleteItem(item)">点击删除{{item.title}}</m-button>
  </div>
</template>

<script lang="ts">
import { defineComponent,ref } from 'vue'
import { $Message } from '../index'
export default defineComponent({
	components: {},
	setup() {

    type Item = {
      title:string,
      close?:()=>void
    }

    let list = ref<Item[]>([]);

		const openSuccessTitle = () => {

      const item:Item = {
        title:`title:${list.value.length}`
      }

			const res = $Message.success({
        title:item.title,
        duration: 300000,
      });

      item.close = res.close;

      list.value.push(item);
		}

    const deleteItem = (item:Item)=>{
      item.close?.();
      list.value = list.value.filter(info => info !== item);
    }
	

		return {
			openSuccessTitle,
      list,
      deleteItem
		}
	}
})
</script>
