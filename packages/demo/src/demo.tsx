/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-30 15:05:58
 * @Description: vitePress demo 
 */
import { h, ref, Transition, toRefs, reactive, computed, defineComponent, PropType } from 'vue';
import '../styles/index.css';

const avatarProps = {
    src: String,
    radius: String,
    size: {
        type: [String, Number] as PropType<number | 'small' | 'medium' | 'large'>,
        default: 'medium'
    },
    fit: {
        type: String as PropType<'fill' | 'contain' | 'cover' | 'none' | 'scale-down'>,
        default: 'fill'
    },
    onError: Function as PropType<(e: Event) => void>,
} as const;

interface dataProps {
    isDemoHover?: Boolean,
    demoMounseEnter?: (e: MouseEvent) => void,
    demoMounseLeave?: (e: MouseEvent) => void,
    isControlHover?: Boolean,
    controlMounseEnter?: (e: MouseEvent) => void,
    controlMounseLeave?: (e: MouseEvent) => void,
};

const demo = defineComponent({
    name: 'demo',
    props: avatarProps,
    setup(props) {
        let open = ref(false);
        const changeOpen = () => {
            open.value = !open.value;
        }
        const controlText = computed(() => {
            return open.value ? '隐藏代码' : '展开代码'
        });
        //demo data
        const demoData: dataProps = reactive({
            isDemoHover: false,
            demoMounseEnter: () => {
                demoData.isDemoHover = true;
            },
            demoMounseLeave: () => {
                demoData.isDemoHover = false;
            },
        });
        const demoDataAsRefs = toRefs(demoData);
        //demo data
        const controlData: dataProps = reactive({
            isControlHover: false,
            controlMounseEnter: () => {
                controlData.isControlHover = true;
            },
            controlMounseLeave: () => {
                controlData.isControlHover = false;
            },
        });
        const controlDataAsRefs = toRefs(controlData);
        // return data
        return { open, changeOpen, controlText, ...demoDataAsRefs, ...controlDataAsRefs };
    },
    render() {
        const { $slots } = this;
        const { open, controlText, changeOpen } = this;
        const { isDemoHover, demoMounseEnter, demoMounseLeave } = this;
        const { isControlHover, controlMounseEnter, controlMounseLeave } = this;
        return (
            <div class={'m-demo'} onMouseenter={demoMounseEnter} onMouseleave={demoMounseLeave}>
                {/* 代码展示 */}
                <div class={'m-demo-source'}>{$slots.source?.()}</div>
                {/* 代码内容 */}
                <div class={'m-demo-container'}>
                    {
                        open ? $slots.desc : null
                    }
                    {/* 代码 */}
                    <div class={'m-demo-code'}>
                        {
                            open ? $slots : null
                        }
                    </div>
                    {/* 控制 */}
                    <div class={['m-demo-control', isControlHover && 'm-demo-control-hovering']} onMouseenter={controlMounseEnter} onMouseleave={controlMounseLeave} onClick={changeOpen}>
                        <i class={['m-demo-control-icon', isDemoHover && 'm-demo-control-icon-hover', isControlHover && 'm-demo-control-icon-hovering', open && 'm-demo-control-icon-open']}></i>
                        <Transition name={'m-demo-control-text-slide'}>
                            {{
                                default: () =>
                                    isDemoHover ? (
                                        <span class={'m-demo-control-text'}>{controlText}</span>
                                    ) : null
                            }}
                        </Transition>
                    </div>
                </div>
            </div >
        )
    }
});

export default demo;