
# 组件开发文档

### 新建一个新的组件

1、 新建组件文件夹

```
mkdir packages/components/breadcrumb
```

2、 新建组件文件夹

```
mkdir packages/components/breadcrumb/styles
mkdir packages/components/breadcrumb/src
```

3、 添加入口文件

```
touch packages/components/breadcrumb/index.ts
touch packages/components/breadcrumb/src/Breadcrumb.tsx
touch packages/components/breadcrumb/src/BreadcrumbProps.ts
touch packages/components/breadcrumb/styles/index.less
touch packages/components/breadcrumb/index.md
```

4. 组件内容
   
```vue
import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled } from '../../utils/types';
import { } from "./BreadcrumbProps"

const BreadcrumbProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
} as const;

const Button = defineComponent({
    name: "Breadcrumb",
    props: BreadcrumbProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {


        return () => {

            return (
                <h2>Hello World</h2>
            )
        }
    }
})
export default Button;
```

5、 样式文件

```less
.m-breadcrumb {
    // 内容部分
}
```

6. 添加整个组件的入口文件

```ts
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Breadcrumb from './src/Breadcrumb'
export const MBreadcrumb: SFCWithInstall<typeof Breadcrumb> = withInstall(Breadcrumb)
export default MBreadcrumb;

export * from './src/Breadcrumb'
```

7. TS组件暴露到全局

```diff
export * from './avatar'
export * from './button'
export * from './checkbox'
export * from './icon'
export * from './radio'
+ export * from './breadcrumb'
```

8、 组件样式暴露到全局

```diff
// 获取每个组件的单独样式
@import '../components/avatar/styles/index.less';
@import '../components/button/styles/index.less';
@import '../components/icon/styles/index.less';
@import '../components/checkbox/styles/index.less';
@import '../components/radio/styles/index.less';
+ @import '../components/breadcrumb/styles/index.less';
```