/**
 * @Description:  Breadcrumb 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: Breadcrumb
 */

import {defineComponent, h, ref, PropType, computed, inject, provide} from 'vue';
import {BreadcrumbProps, BreadcrumbAttrs} from "./BreadcrumbProps"

export default defineComponent({
    name: "Breadcrumb",
    props: BreadcrumbProps,
    emits: ['click'],
    setup(props, {slots, attrs, emit}) {
        provide('breadcrumbProps', props)
        return () => {
            return (
                <div class="m-breadcrumb" aria-labm="Breadcrumb" role="navigation">
                    {slots.default ? slots.default() : null}
                </div>
            )
        }
    }
})


