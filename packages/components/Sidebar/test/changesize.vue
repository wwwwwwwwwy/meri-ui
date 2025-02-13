
  <template>
    <div class="container">
      <m-sidebar v-model:width="width" :changeSize="true" v-model:show="show" :resident="false">
      </m-sidebar>
    </div>
  </template>


<script lang="ts" setup>
import { ref } from "vue"

const width = ref(400);
const show = ref(true);
</script>


<style scoped>
.container{
  height: 320px;
}
</style>
