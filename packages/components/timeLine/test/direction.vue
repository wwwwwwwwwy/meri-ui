<!--
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 17:58:08
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-14 11:31:02
 * @Description: 
-->
<template>
    <div style='display:flex'>
        <m-timeline :source='activities' :direction='"vertical"'></m-timeline>
        <m-timeline :source='activities' :direction='"horizontal"'></m-timeline>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
    setup() {
        const activities = ref([
            {
                id: '1wwww',
                tips: '支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标',
                name: '2018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:46',
            },
            {
                id: 'ssssd',
                tips: '111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasdddddddddddddddd',
                name: '2018-04-03 20:46',
            },
            {
                id: 'weedd',
                tips: '支持自定义尺寸',
                name: '111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasdddddddddddddddd',
            },
            {
                id: '4222',
                tips: 'hdsjssks',
                name: '2018-04-03 20:46',
            },
        ])
        return { activities }
    },
})
</script>