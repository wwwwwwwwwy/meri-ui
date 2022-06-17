/**
 * @Description:  Breadcrumb 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: Breadcrumb
 */

import {defineComponent, h, ref, PropType, computed, inject} from 'vue';
import {BreadcrumbProps, BreadcrumbAttrs, BreadcrumbItemProps} from "./BreadcrumbProps"
import router from "vue-router";
import Icon from "../../icon";

export default defineComponent({
    name: "BreadcrumbItem",
    emits: ['click'],
    props: BreadcrumbItemProps,
    setup(props, {slots, attrs, emit}) {
        const breadcrumbProps = inject<any>('breadcrumbProps');

        console.log(breadcrumbProps.separator);

        const itemProps = {
            class: ["m-breadcrumb__item"],
            onclick: () => {
                if (!props.to) return;
                console.log(props.to);
            },
        }

        const innerProps = {
            class: ["m-breadcrumb__inner", props.to ? "is-link" : "",],
            role: "link",
        };


        return () => {
            return (
                <div {...itemProps}>
                        <span {...innerProps} >
                            {slots.default ? slots.default() : null}
                        </span>
                    <span class="m-breadcrumb__separator">
                        {breadcrumbProps.separator ? breadcrumbProps.separator : <Icon type={breadcrumbProps.separatorIcon}/>}
                    </span>
                </div>
            )
        }
    }
})


