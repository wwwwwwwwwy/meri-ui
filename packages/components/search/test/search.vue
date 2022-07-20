<template>
  <div style="display: flex;width: 100%;justify-content: space-around;">
    <m-search
      @change="handleChange"
      :clearable="false"
    > </m-search>
    <m-search
      @change="handleChange"
      :border="false"
    > </m-search>
  </div>
</template>



<script setup>
const handleChange = val => {
	console.log(val)
}
</script>
