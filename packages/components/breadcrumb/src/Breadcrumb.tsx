/**
 * @Description:  Breadcrumb 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: Breadcrumb
 */

import {defineComponent, h, onMounted, provide, ref, renderSlot, toRef} from 'vue';

const breadcrumbProps = {
    separator: {
        type: String,
        default: '>'
    },
    numberEllipsis: {
        type: Number,
        default: 5
    }
};

export default defineComponent({
    name: "Breadcrumb",
    props: breadcrumbProps,
    emits: ['change'],
    render() {
        return (
            <nav class="m-breadcrumb" aria-labm="Breadcrumb">
                <ul>
                    <li {...this.itemProps}>
                         <span
                             class="m-breadcrumb-item-link">首页</span>
                        <span class="m-breadcrumb-item__separator"
                              aria-hidden="true">{this.$props.separator}
                    </span>
                    </li>
                    <li {...this.itemProps}>
                         <span
                             class="m-breadcrumb-item-link">首页</span>
                        <span class="m-breadcrumb-item__separator"
                              aria-hidden="true">{this.$props.separator}
                    </span>
                    </li>
                </ul>
            </nav>
        )
    },
    setup(props: any, ctx: any) {


        const itemNum = 6;

        console.log(ctx);


        const change = (e: any) => {

            const vn = e?.target?.parentElement;

            const url = vn?.getAttribute('url');

            if (vn && url) {
                ctx.emit('change', url);
            }
        }


        // const contentDoc = ;
        // console.log(slots);

        const itemProps: any = {
            class: ["m-breadcrumb-item", props.url ? 'm-breadcrumb-item--clickable' : ''],
        }


        provide('breadcrumbInjectionKey', {
            separatorRef: toRef(props, 'separator')
        });


        return {
            change,
            itemNum,
            itemProps
        }
    },

})


