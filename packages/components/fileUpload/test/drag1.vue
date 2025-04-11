<template>
    <div class="file">
        <div class="upload-style">
            <m-fileUpload :type="'drop'" :multiple='true' action='https://dev.yushu.cloud/mid-frame-server/upload/fms'>
            </m-fileUpload>
        </div>
    </div>
</template>
<script lang="ts">
import { defineComponent, reactive } from 'vue'

export default defineComponent({
    setup() {
        return {}
    }
})
</script>
<style scoped lang="less" >
.file {
    width: 300px;

    .upload-style {
        margin-top: 10px;
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
    }
}
</style>