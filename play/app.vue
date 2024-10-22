
  <template>
    <m-sidebar v-model:width="width" :changeSize="true" v-model:show="show" :resident="false">
    </m-sidebar>
</template>


<script lang="ts" setup>
import { ref } from "vue"

const width = ref(400);
const show = ref(true);
</script>
