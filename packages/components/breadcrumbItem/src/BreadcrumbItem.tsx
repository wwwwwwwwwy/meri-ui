/*
 * @Description: 面包屑item组件
 */
import {defineComponent, h, inject} from 'vue';
import MIcon from "../../icon";
import {mBreadcrumbKey} from '../../breadcrumb/tokens';
import {BreadcrumbItemProps} from "./BreadcrumbItemProps";

const BreadcrumbItem = defineComponent({
    name: "BreadcrumbItem",
    props: BreadcrumbItemProps,
    components: {
        MIcon,
    },
    setup(props, {slots, attrs, emit}) {
        // 获取Breadcrumb的props
        const parent = inject(mBreadcrumbKey, undefined);
        return () => {
            return (
                <div class="m-breadcrumb-item">
                    {
                        !props.to ? (
                            <span class="m-breadcrumb__text">{slots.default?.()}</span>
                        ) : (
                            <a
                                class='m-breadcrumb__link'
                                href={props.to}
                            >{slots.default?.()}</a>
                        )
                    }
                    {
                        parent && parent.separator ? (
                            <span class='separator'>{parent.separator}</span>) : (
                            <MIcon
                                type='IconNextrnLevel'
                                class='separator'
                            />
                        )
                    }
                </div>
            )
        }
    }
})
export default BreadcrumbItem;