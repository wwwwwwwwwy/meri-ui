<template>
  <div>
    <m-imageUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='http://120.53.206.130/api/upload/fms'
      accepts=".gjf,.jpeg,.jpe,.jpg,.png"  @changList='changList' @change="change"></m-imageUpload>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from "vue";

export default defineComponent({
  setup() {
    const defaultFileList: Array<object> = reactive([]);
    const change = (file: any) => {
      console.log(file, "file", defaultFileList, "fileList");
    };
    const changList=(arrs:Array<string>)=>{
          console.log(arrs,'nihaha')
    }
    return { changList,change };
  },
});
</script>
