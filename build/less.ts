import { run } from "./utils";


// 删除之前的文件
export default async () => {
    return Promise.all([
        run('postcss packages/**/*.less -u autoprefixer --base packages --dir es'),
        run('postcss packages/**/*.less -u autoprefixer --base packages --dir lib')
    ])
};