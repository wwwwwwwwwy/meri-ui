import { defineComponent, h } from "vue"
import { IconMeriActionRefresh } from "meri-icon";


// 当前是否加载
export default (loading: boolean) => {
    return loading ? <div class="meri-table-loading"><IconMeriActionRefresh size={16} /> </div> : null;
}