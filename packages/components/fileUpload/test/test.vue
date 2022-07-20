<template>
<div class="upload-style">


 <m-fileUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='http://120.53.206.130/api/upload/fms'
       @changList='changList' @change="change" type='drop'></m-fileUpload>
       <m-fileUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='http://120.53.206.130/api/upload/fms'
       @changList='changList' @change="change" type='base'></m-fileUpload>
</div>
</template>
<script lang="ts">
import { defineComponent, reactive } from "vue";

export default defineComponent({
  setup() {
   
    const change = (file: any) => {
      console.log(file, "file");
    };
    const changList=(arrs:Array<string>)=>{
          console.log(arrs,'urllist')
    }
    return { changList,change };
  },
});
</script>
<style scoped>
.upload-style{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
</style>