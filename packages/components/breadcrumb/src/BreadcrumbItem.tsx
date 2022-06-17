/**
 * @Description:  Breadcrumb 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: Breadcrumb
 */

import {defineComponent, h, ref, PropType, computed, inject} from 'vue';
import Icon from "../../icon";

const breadcrumbItemProps = {
    url: {
        type: String,
        default: ''
    },
};


export default defineComponent({
    name: "BreadcrumbItem",
    emits: ['click'],
    props: breadcrumbItemProps,
    setup(props: any) {

        const breadcrumbInjectionKey = inject<any>('breadcrumbInjectionKey');

        const itemProps: any = {
            class: ["m-breadcrumb-item", props.url ? 'm-breadcrumb-item--clickable' : ''],
        }

        if (props.url) itemProps.url = props.url;

        return {
            itemProps,
            breadcrumbInjectionKey
        }
    },
    render() {
        return (
            <li {...this.itemProps}>
                <span class="m-breadcrumb-item-link">{this.$slots.default ? this.$slots.default() : null}</span>
                <span class="m-breadcrumb-item__separator"
                      aria-hidden="true">{this.breadcrumbInjectionKey.separatorRef.value}
                    </span>
            </li>
        )
    }
})


