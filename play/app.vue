<template>
 <!-- <m-fileUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='http://120.53.206.130/api/upload/fms'
       @changList='changList' @change="change" type='drop'></m-fileUpload> -->
       <!-- <m-imageUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='http://120.53.206.130/api/upload/fms'
      accepts=".gjf,.jpeg,.jpe,.jpg,.png"  @changList='changList' @change="change"></m-imageUpload> -->
        <m-ToolTip :limit='3' :multiple='true' host='http://120.53.206.130/api' action='http://120.53.206.130/api/upload/fms'
       @changList='changList' @change="change" type='drop'>
        <div>
          我要个tip
        </div>
       </m-ToolTip>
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