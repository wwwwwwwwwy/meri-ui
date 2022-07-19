
import { defineComponent, h, ref, PropType, computed, TransitionGroup, createApp, Teleport, createVNode, render, VNode } from 'vue';
import MButton from '../../button/index';

interface DrawerList {
    type: string,
    title: string,
    button: string,
    buttonClick: any,
    showClose: boolean,
    className: string
}


const DrawerProps = {
    DrawerList: {
        type: Object as PropType<DrawerList[]>,
        default: () => [],
    }
} as const;

const Drawer = defineComponent({
    components: { MButton, },
    name: "Drawer",
    props: DrawerProps,
    emits: [''],
    setup(props, { slots, attrs, emit }) {
        console.log(props)
        return () => {
            return (
                <div class="drawer_container">
                    1111
                </div>
            )
        }
    }
})

interface DrawerProps {
    closeDrawer: any
}

class DrawerClass implements DrawerProps {
    closeDrawer(){

    }
}

export const $Drawer = new DrawerClass();

export default Drawer;
