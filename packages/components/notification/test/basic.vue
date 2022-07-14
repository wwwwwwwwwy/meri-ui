<template>
    <m-button @click="info(v)" v-for="(v,index) in dataList" :key="index">{{ v.title }}</m-button>
    <m-button @click="destroyAll">清空</m-button>
</template>
<script lang="ts">
import { AnyTypeAnnotation } from '@babel/types';
import { defineComponent } from 'vue';
import Notification from "../index";

export default defineComponent({
    setup() {
        const dataList:object[] = [
            {
                title: "默认位置",
                content: "策略内容已成功刷新，请查收"
            },
            {
                title: "上右",
                content: "11212",
                dangerouslyUseHTMLString: true,
                duration: 0,
            },
        ]
        const info = (item: any) => {
            Notification.info({
                ...item,
                onClose: () => {
                    console.log("close");
                },
                onClick: () => {
                    console.log("click");
                },
            });
        }
        const destroyAll = () => {
            Notification.destroyAll()
        }
        return {
            destroyAll,
            dataList,
            info,
        }
    },
})
</script>
