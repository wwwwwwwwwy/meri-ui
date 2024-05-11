const fs = require('fs')
const path = require('path')

// 获取执行路径
const projectPath = process.cwd()

// node_modules 目录路径
const nodeModulesPath = path.join(projectPath, 'node_modules')

// 读取文件夹中的内容
fs.readdir(nodeModulesPath, (err, files) => {
	if (err) {
		console.error('读取 node_modules 目录失败：', err)
		return
	}

	// 遍历文件夹中的每个文件夹
	files.forEach(folder => {
		const packageJsonPath = path.join(nodeModulesPath, folder, 'package.json')

		// 检查当前文件夹是否包含 package.json 文件
		fs.access(packageJsonPath, fs.constants.F_OK, err => {
			if (err) {
				console.error(`${folder} 文件夹下没有 package.json 文件`)
				return
			}

			// 读取 package.json 文件
			fs.readFile(packageJsonPath, 'utf8', (err, data) => {
				if (err) {
					console.error(`读取 ${folder}/package.json 文件失败：`, err)
					return
				}

				try {
					const packageJson = JSON.parse(data)
					console.log(`${folder} 的版本号为：${packageJson.version}`)
				} catch (error) {
					console.error(`解析 ${folder}/package.json 文件失败：`, error)
				}
			})
		})
	})
})
