<template>
    <div>
        {{ value.join(',') }}
        <m-tree-select v-model="value" :data="options" prefix="" :size="346" :loading="true"
            clearable :searchable="true" :panel-searchable="true" menu-size="auto" :has-check-all="true"></m-tree-select>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import option from './option.json';

const value =ref(['Fl61011220101bc101e0978941c68884a1eacaccf322']);

const options = ref(option)

</script>
