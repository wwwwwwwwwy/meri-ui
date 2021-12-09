import { series, parallel } from "gulp"
import { withTaskName, run } from "./utils"
import { RootSrc } from "./utils/paths";
import path from "path";
import fs from "fs/promises"

// 全部驼峰命名
const componentName = "SelctOption";
const dir = Array.from(componentName).map((word, index) => index == 0 ? word.toLowerCase() : word).join('');
const className = `m${componentName}`.replace(/[A-Z]/g, (str) => `-${str.toLowerCase()}`)

export default series(
    withTaskName("创建一个新的组件", async (...argu) => {
        console.log(argu)
    }),
    withTaskName("生成文件夹", series(
        () => run(`mkdir ${path.resolve(RootSrc, `packages/components/${dir}`)}`),
        () => run(`mkdir ${path.resolve(RootSrc, `packages/components/${dir}/styles`)}`),
        () => run(`mkdir ${path.resolve(RootSrc, `packages/components/${dir}/src`)}`),
    )),
    withTaskName("生成文件", parallel(
        () => run(`touch ${path.resolve(RootSrc, `packages/components/${dir}/index.ts`)}`),
        () => run(`touch ${path.resolve(RootSrc, `packages/components/${dir}/styles/index.less`)}`),
        () => run(`touch ${path.resolve(RootSrc, `packages/components/${dir}/index.md`)}`),
        () => run(`touch ${path.resolve(RootSrc, `packages/components/${dir}/src/${componentName}.tsx`)}`),
        () => run(`touch ${path.resolve(RootSrc, `packages/components/${dir}/src/${componentName}Props.ts`)}`),
    )),
    withTaskName("写入文件", parallel(
        async () => {
            fs.writeFile(path.resolve(RootSrc, `packages/components/${dir}/index.ts`), `
            import { withInstall, SFCWithInstall } from '../utils/with-intall'
            import ${componentName} from './src/${componentName}'
            export const M${componentName}: SFCWithInstall<typeof ${componentName}> = withInstall(${componentName})
            export default M${componentName};
            
            export * from './src/${componentName}'`)
        },
        async () => {
            fs.writeFile(path.resolve(RootSrc, `packages/components/${dir}/styles/index.less`), `
            .${className}{

            }`)
        },
        async () => {
            fs.writeFile(path.resolve(RootSrc, `packages/components/${dir}/index.md`), `
            ---
            index: 0
            text: ${componentName}
            sidebarDepth: 2
            ---

            # ${componentName}
            `)
        },
        async () => {
            fs.writeFile(path.resolve(RootSrc, `packages/components/${dir}/src/${componentName}.tsx`), `
            import { defineComponent, h, ref, PropType, computed } from 'vue';
            import { } from '../../utils/types';
            import { } from "./${componentName}Props"
            
            const ${dir}Props = {

            } as const;
            
            const ${componentName} = defineComponent({
                name: "${componentName}",
                props: ${dir}Props,
                emits: ['click'],
                setup(props, { slots, attrs, emit }) {
            
            
                    return () => {
            
                        return (
                            <div>
                                {slots.default?.()}
                            </div>
                        )
                    }
                }
            })
            export default ${componentName};
            `)
        },
        async () => {
            fs.writeFile(path.resolve(RootSrc, `packages/components/${dir}/src/${componentName}Props.ts`), `export default {}`)
        },
        async () => {
            fs.appendFile(path.resolve(RootSrc, `packages/components/components.ts`), `\nexport * from './${dir}'`)
        },
        async () => {
            fs.appendFile(path.resolve(RootSrc, `packages/theme/index.less`), `\n@import '../components/${dir}/styles/index.less';`)
        },
    )),
)