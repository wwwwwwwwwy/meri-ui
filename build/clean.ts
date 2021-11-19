import { run } from "./utils";


// 删除之前的文件
export default async () => {
    return Promise.all([
        run('rimraf es'),
        run('rimraf lib')
    ])
};