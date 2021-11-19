import { run } from "./utils";

// 生成es 文件
export default async () => {
    await run("tsc -b --force packages/tsconfig.cjs.json")
    await run("rimraf lib/*.tsbuildinfo")
};