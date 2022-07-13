/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Loading
 */
import {defineComponent, Teleport, h, PropType, ref, watch, onMounted, nextTick, watchEffect} from 'vue';
import {useZIndex} from "../../utils/z-index";
import plane from "../image/plane.gif";

const loadingProps = {
    target: {
        type: String,
        default: 'body'
    }
};

export default defineComponent({
    name: "Loading",
    props: loadingProps,
    inheritAttrs: false,
    render() {
        const {style, progress, $props: {target}} = this;
        return (
            <Teleport to={target}>
                <div class="m-loading-mask" style={style}>
                    <div class="m-loading-spinner">
                        <img class="m-loading-plane" src={plane} alt=""/>
                        <div class="m-loading-bar" style={`--m-progress-w:${progress}%`}></div>
                    </div>
                </div>
            </Teleport>
        );
    },
    setup(props, {slots, attrs, emit}) {
        //  获取index
        const {nextZIndex} = useZIndex();
        // 进度条
        const progress = ref(0);
        //秒数
        const seed = ref(100);

        let randomNum = (Math.floor(Math.random() * 5) * 10) || 20;

        const style = {
            zIndex: nextZIndex(),
            background: "rgba(255, 255, 255, 1)",
        };

        function setProgress(num: number) {
            randomNum = num;
            let timer = setInterval(() => {
                progress.value += 1;
                if (progress.value >= randomNum) {
                    clearInterval(timer);
                }
            }, 50)

        }

        setProgress(randomNum);


        return {
            style,
            progress,
            setProgress
        }
    }
})
