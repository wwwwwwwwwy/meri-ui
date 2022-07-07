<!--
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 17:58:08
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-07 14:31:42
 * @Description: 
-->
<template>
    <div>
        <m-dropdown type='primary' :width='200' :items='list' @itemClick='clickItem'>primary</m-dropdown>

        <m-dropdown :width='200' :items='list' @itemClick='clickItem'>default</m-dropdown>

        <m-dropdown type='link' :width='200' :items='list' @itemClick='clickItem'>link</m-dropdown>

        <m-dropdown type='text' :width='200' :items='list' @itemClick='clickItem'>text</m-dropdown>

        <m-dropdown type='primary' splitButton='true' :width='200' :items='list' @itemClick='clickItem'>primary + splitButton</m-dropdown>

        <m-dropdown :width='200' splitButton='true' :items='list' @itemClick='clickItem'>default + splitButton</m-dropdown>

        <m-dropdown type='link' splitButton='true' :width='200' :items='list' @itemClick='clickItem'>link + splitButton</m-dropdown>

        <m-dropdown type='text' splitButton='true' :width='200' :items='list' @itemClick='clickItem'>text + splitButton</m-dropdown>
        <div style='width:250px;display:flex'>
            <m-timeline :source='activities' :direction='"vertical"' :lineType='"dashed"' :sort='"default"' :size='"small"'></m-timeline>
            <m-timeline :source='activities' :direction='"vertical"' :sort='"number"'></m-timeline>
            <m-timeline :source='activities' :direction='"vertical"' :sort='"icon"' :defaultColor="false"></m-timeline>
        </div>
        <div>
            <m-timeline :source='activities' :direction='"horizontal"' :lineType='"dashed"' :defaultColor="false"></m-timeline>
            <m-timeline :source='activities' :direction='"horizontal"' :sort='"number"' :size='"small"' :lineType='"solid"'></m-timeline>
            <m-timeline :source='activities' :direction='"horizontal"' :sort='"icon"' :size='"small"' :lineType='"solid"'></m-timeline>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
    setup() {
        const list = ref([
            {
                id: 1,
                name: 11,
            },
            {
                id: 1,
                name: 22,
            },
            {
                id: 1,
                name: 33,
            },
        ])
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

        const clickItem = (...argu: any) => console.log(argu)

        return { list, clickItem, activities }
    },
})
</script>