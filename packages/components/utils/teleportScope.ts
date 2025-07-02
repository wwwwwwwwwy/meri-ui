
import { ref, computed } from "vue";


export const teleportScopeClass = ref<string>("");

// 设置相关项目名称
export const setTeleportScopeClass = (projectName: string) => teleportScopeClass.value = projectName;

export const getTeleportScopeClass = computed(() => [teleportScopeClass.value]);