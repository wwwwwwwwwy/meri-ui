/*
 * @Description: 面包屑组件
 */
import {defineComponent, h, provide} from 'vue';
import {BreadcrumbProps} from "./BreadcrumbProps";
import {mBreadcrumbKey} from '../tokens'

const Breadcrumb = defineComponent({
    name: "Breadcrumb",
    props: BreadcrumbProps,
    setup(props, {slots, attrs, emit}) {
        // 将Breadcrumb注入到子组件中
        provide(mBreadcrumbKey, props);
        return () => {
            return (
                <div class="m-breadcrumb">
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Breadcrumb;