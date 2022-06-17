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
                 <ul onClick={this.change}>
                    {this.$slots ? this.$slots : null}
                    {/*{this.$slots.default ? this.$slots.default()[0] : null}*/}
                    {/*<BreadcrumbItem  class="m-breadcrumb-item--trigger">...</BreadcrumbItem>*/}
                    {/*{this.$slots.default ? this.$slots.default()[this.itemNum] : null}*/}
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


        provide('breadcrumbInjectionKey', {
            separatorRef: toRef(props, 'separator')
        });


        return {
            change,
            itemNum,
        }
    },

})


