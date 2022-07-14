<!--
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 17:58:08
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-14 10:50:44
 * @Description: 
-->
<template>
    <div style='width:250px;display:flex'>
        <m-timeline :source='activities' :direction='"vertical"' :lineType='"dashed"' :sort='"default"' :size='"small"'></m-timeline>
        <m-timeline :source='activities' :direction='"vertical"' :sort='"number"'></m-timeline>
        <m-timeline :source='activities' :direction='"vertical"' :sort='"icon"'></m-timeline>
    </div>
    <div>
        <m-timeline :source='activities' :direction='"horizontal"' :lineType='"dashed"'></m-timeline>
        <m-timeline :source='activities' :direction='"horizontal"' :sort='"number"' :size='"small"' :lineType='"solid"'></m-timeline>
        <m-timeline :source='activities' :direction='"horizontal"' :sort='"icon"' :size='"small"' :lineType='"solid"'></m-timeline>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
    setup() {
        const activities = ref([
             {
                content: '支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标',
                timestamp: '2018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:46',
                icon: 'el-icon-more',
                status: 'finish',
            },
            {
                content: '111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasdddddddddddddddd',
                timestamp: '2018-04-03 20:46',
                status: 'error',
                color:'#F1E05A',
            },
            {
                content: '支持自定义尺寸',
                timestamp: '111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasdddddddddddddddd',
                color: '#0bbd00',
                status: 'error',
            },
            {
                content: 'hdsjssks',
                timestamp: '2018-04-03 20:46',
                status: 'success',
            },
        ])

        return { activities }
    },
})
</script>