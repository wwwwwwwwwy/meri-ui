<!--
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 17:58:08
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-14 11:43:39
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
            <m-timeline
                v-model='on3'
                :source='activities'
                :direction='"vertical"'
                :lineType='"dashed"'
                :sort='"default"'
                :size='"small"'
                :defaultColor='false'
            ></m-timeline>
            <m-timeline v-model='on3' :source='activities' :direction='"vertical"' :lineType='"dashed"' :sort='"default"' :size='"small"'></m-timeline>
            <m-timeline v-model='on4' :source='activities' :direction='"vertical"' :sort='"number"'></m-timeline>
            <m-timeline v-model='on5' :source='activities' :direction='"vertical"' :sort='"icon"' :defaultColor='false'></m-timeline>
        </div>
        <div>
            <m-timeline v-model='on' :current='1' :source='activities' :direction='"horizontal"' :lineType='"dashed"' :defaultColor='false'></m-timeline>
            <m-timeline
                @Change='onCurChanged'
                v-model='on1'
                :current='2'
                :source='activities'
                :direction='"horizontal"'
                :sort='"number"'
                :size='"small"'
                :lineType='"solid"'
            ></m-timeline>
            <m-timeline
                v-model='on'
                :current='2'
                :source='activities'
                :direction='"horizontal"'
                :sort='"number"'
                :size='"small"'
                readonly
                :lineType='"solid"'
            ></m-timeline>
            <m-timeline v-model='on2' :current='3' :source='activities' :direction='"horizontal"' :sort='"icon"' :size='"small"' :lineType='"solid"'></m-timeline>
        </div>
        <div>---------------------------------------------------------------------------------------------</div>
        <div style='display:flex'>
            <m-timeline :source='activities1' :direction='"vertical"'></m-timeline>
            <m-timeline :source='activities1' :direction='"horizontal"'></m-timeline>
        </div>

        <div></div>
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
        const on = ref('1wwww')
        const on1 = ref('1wwww')
        const on2 = ref('1wwww')
        const on3 = ref('1wwww')
        const on4 = ref('1wwww')
        const on5 = ref('1wwww')

        const activities = ref([
            {
                type: 'success',
                id: '1wwww',
                tips: '支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标支持使用图标',
                name: '2018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:462018-04-12 20:46',
                icon: 'IconMeriActionAdd',
            },
            {
                id: 'ssssd',
                tips: '111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasdddddddddddddddd',
                name: '2018-04-03 20:46',
                status: 'error',
                color: '#F1E05A',
                icon: 'IconMeriActionMinus',
            },
            {
                id: 'weedd',
                tips: '支持自定义尺寸',
                name: '111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaasdddddddddddddddd',
                color: '#0bbd00',
                status: 'error',
                icon: 'IconMeriActionDone',
            },
            {
                id: '4222',
                tips: 'hdsjssks',
                name: '2018-04-03 20:46',
                status: 'success',
                icon: 'IconMeriActionClose',
            },
        ])
        const activities1 = ref([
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
        const clickItem = (...argu: any) => console.log(argu)
        const onCurChanged = (cur: any, e: any) => {
            console.log(cur.id)
            console.log(e)
        }

        return { list, clickItem, activities, on, on1, on2, on3, on4, on5, onCurChanged, activities1 }
    },
})
</script>
<style>
.item {
    width: 150px;
    height: 80px;
    display: flex;
    flex-flow: column;
    align-items: center;
}
</style>