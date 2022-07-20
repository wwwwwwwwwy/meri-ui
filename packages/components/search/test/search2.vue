<template>
  <div style="display: flex;width: 100%;justify-content: space-around;">
    <m-search @change="handleChange" />
    <m-search
      type="enter"
      :border="false"
      @enter="handleChange"
    />
  </div>
</template>

<script setup>
const handleChange = val => {
	console.log(val)
}
</script>
