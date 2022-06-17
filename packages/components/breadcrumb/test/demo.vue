<template>
  <m-breadcrumb separator=">" @change="change">
<!--    <m-breadcrumb-item url="/a">四川省</m-breadcrumb-item>-->
<!--    <m-breadcrumb-item url="/b">成都市</m-breadcrumb-item>-->
<!--    <m-breadcrumb-item url="/c">高新区</m-breadcrumb-item>-->
<!--    <m-breadcrumb-item url="/d">太平洋</m-breadcrumb-item>-->
<!--    <m-breadcrumb-item url="/f">太平洋</m-breadcrumb-item>-->
<!--    <m-breadcrumb-item url="/f">太平洋</m-breadcrumb-item>-->
<!--    <m-breadcrumb-item url="/f">太平洋</m-breadcrumb-item>-->
<!--    <m-breadcrumb-item>太平洋</m-breadcrumb-item>-->
  </m-breadcrumb>
</template>

<script lang="ts" setup>

const change = (url: string) => {
  console.log(url, 1);
}

</script>
