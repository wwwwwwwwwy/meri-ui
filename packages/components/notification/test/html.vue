<template>
    <m-button @click="open"> Use HTML String</m-button>
</template>
<script lang="ts">
import { AnyTypeAnnotation } from '@babel/types';
import { defineComponent } from 'vue';
import Notification from "../index";

export default defineComponent({
    setup() {
        const open = (item: any) => {
            Notification.info({
                title: 'HTML String',
                dangerouslyUseHTMLString: true,
                content: "<strong>This is <i>HTML</i> string</strong>",
            });
        }
       
        return {
            open
        }
    },
})
</script>
