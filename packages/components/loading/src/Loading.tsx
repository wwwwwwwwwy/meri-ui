/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Loading
 */
import {defineComponent, Teleport, h, PropType, ref, computed, watch, onMounted, nextTick, watchEffect, Ref} from 'vue';
import {useZIndex} from "../../utils/z-index";
import plane from "../image/plane.gif";
import _ from "lodash";
import illustration from '../../illustration'
import button from "../../button";
const loadingProps = {
    target: {
        type: String,
        default: 'body'
    },
    fullscreen: {
        type: Boolean,
        default: false
    },
    // 是否显示进度条
    progressStrip: {
        type: Boolean,
        default: false
    },
    // 是否滚动页面
    lock: {
        type: Boolean,
        default: false
    },
    //加载超时时间
    time: {
        type: Number,
        default: 10
    },
    // 自定义class
    customClass: {
        type: String,
    },
    reload: {
        type: Function
    }
};


export default defineComponent({
    name: "Loading",
    props: loadingProps,
    inheritAttrs: false,
    components: {
        illustration,
        "m-button": button
    },
    render() {
        const {style, state, progress, $props: {target, fullscreen, progressStrip, customClass, reload}} = this;


        //加载中的node
        const ongoingNode = <div>
            <img class="m-loading-plane" src={plane} alt="加载中"/>
            {progressStrip ? <div class="m-loading-bar"></div> : null}
        </div>

        // 加载失败时的 slot
        const reloadSlots = {
            footer: () =>
                <m-button
                    size="small"
                    onClick={reload}
                    type="primary">重新加载
                </m-button>
        };
        // 加载失败时的提示
        const failNode =
            <illustration
                v-slots={reloadSlots}
                type="pageLoadFailure"
                size="small"
                title="页面加载失败">
            </illustration>

        return (
            <Teleport to={target}>
                <div class={["m-loading-mask", fullscreen ? "is-fullscreen" : null, customClass]}
                     style={{...style, ...{"--m-progress-w": `${progress}%`}}}>
                    <div class="m-loading-spinner">
                        {state === "fail" ? failNode : ongoingNode}
                    </div>
                </div>
            </Teleport>
        );

    },
    setup(props, {slots, attrs, emit}) {

        let limitSetInterval: any = null;  // 限制定时器
        let progressSetInterval: any = null;  // 进度条定时器
        let time: number = 0;  // 当前秒数
        const state = ref("ongoing");  // 当前状态 ongoing 加载中  fail 加载失败
        const progress = ref(0);  // 页面显示的进度
        let randomProgress: number = 0;  // 指定进度


        //加载
        function loading(type: string, num: number, callback?: () => void) {

            //  禁止滚动
            if (props.lock) document.body.style.overflow = 'hidden';

            // 如果加载成功清楚之前的定时器
            if (type === 'success') {
                clearInterval(limitSetInterval);
                clearInterval(progressSetInterval);

                //   没有进度条直接 callback
                if (!props.progressStrip) {
                    callback?.();
                    if (props.lock) document.body.style.overflow = 'auto';
                }
            }

            //显示进度条的情况
            if (props.progressStrip) {
                randomProgress = num;

                const seed = type === "random" ? randomProgress : _.random(10, 20); //  秒
                //  进度条定时器
                progressSetInterval = setInterval(() => {
                    progress.value++;

                    if (progress.value >= randomProgress) {
                        clearInterval(progressSetInterval); // 清除定时器
                        callback?.();
                    }

                    //滚动条加载完成
                    if (progress.value === 100) {
                        if (props.lock) document.body.style.overflow = 'auto';
                    }

                }, seed);
            }
        }

        // 加载失败 超时
        function timeout() {
            limitSetInterval = setInterval(() => {
                time++;
                // 如果秒数大于等于10，则清除定时器，加载失败
                if (time === props.time) {
                    clearInterval(limitSetInterval); // 清除定时器
                    clearInterval(progressSetInterval); // 清除定时器
                    state.value = "fail"; // 设置加载失败
                }
            }, 1000);
        }

        //  获取index
        const {nextZIndex} = useZIndex();

        // 样式
        const style = {
            zIndex: nextZIndex(),
            background: "rgba(255, 255, 255, 1)",
        };

        //初始化
        loading("random", _.random(5, 80));
        timeout();

        return {
            style,
            state,
            progress,
            loading
        }
    }
})
