<template>
    <m-illustration>
        <template #title>
            <div class="title-box">标题</div>
        </template>
        <template #img>
            我是插画
        </template>
        <template #content>
            <div class="content-box">我是自定义描述<a>查看详情</a></div>
        </template>
        <template #footer>
            <m-button type="link">Button</m-button>
        </template>
    
    </m-illustration>
</template>
<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
    setup() {
        
    },
})
</script>

<style lang="less" scoped>
.title-box{
    font-size: 14px;
    line-height: 17px;
}
</style>