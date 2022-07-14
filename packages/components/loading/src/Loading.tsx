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
    progressBar: {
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
    setup(props, {slots, attrs, expose}) {

        // 1 加载  0 加载失败
        const state = ref(1);

        // 加载超时时间
        let durationInterval = null;

        //进度条
        const progress = ref(0);

        // 样式
        const style = ref({
            zIndex: useZIndex().nextZIndex(), //  获取index
            background: "rgba(255, 255, 255, 1)",
            "--progress-bar": "0%",
        });

        /**
         *  设置状态
         * @param value
         */
        function setState(value: number) {
            state.value = value;
        }

        /**
         * 设置进度
         * @param value
         */
        function setProgress(value: number) {
            style.value["--progress-bar"] = `${value}%`;
        }

        expose({
            setState,
            setProgress
        })

        return () => {

            // 加载中的node
            const loadNode = (
                <img class="m-loading-plane" src={plane} alt="加载中"/>
            );

            // 加载失败时的提示
            const failNode = (
                <illustration
                    v-slots={{
                        footer: () =>
                            <m-button
                                size="small"
                                onClick={props.reload}
                                type="primary">重新加载
                            </m-button>
                    }}
                    type="pageLoadFailure"
                    size="small"
                    title="页面加载失败">
                </illustration>
            );


            return (
                <div class={["m-loading-mask", props.fullscreen ? "is-fullscreen" : null]}
                     style={style.value}>
                    <div class="m-loading-spinner">
                        {state.value === 1 ? loadNode : failNode}
                        {state.value === 1 && props.progressBar ? <div class="m-loading-bar"></div> : null}
                    </div>
                </div>
            )
        }
    }
})


