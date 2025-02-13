
  <template>
    <div class="container">
      <m-sidebar v-model:width="width" :changeSize="false" v-model:show="show" :resident="true">
      </m-sidebar>
    </div>
  </template>


<script lang="ts" setup>
import { ref } from "vue"

const width = ref(400);
const show = ref(true);
</script>


<style scoped>
.container {
  height: 320px;
}
</style>
