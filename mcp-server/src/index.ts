#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { CallToolRequestSchema, ListToolsRequestSchema, ErrorCode, McpError } from '@modelcontextprotocol/sdk/types.js'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { z } from 'zod'

// 获取当前文件路径
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 假设 mcp-server 位于项目根目录下的 mcp-server 文件夹
// 而 packages 位于项目根目录下的 packages 文件夹
// 开发环境下 src/index.ts -> ../../packages/components
// 生产环境下 dist/index.js -> ../../packages/components
const PROJECT_ROOT = path.resolve(__dirname, '../../')
const COMPONENTS_DIR = path.resolve(PROJECT_ROOT, 'packages/components')

class MeriUiServer {
	private server: Server

	constructor() {
		this.server = new Server(
			{
				name: 'meri-ui-mcp-server',
				version: '0.1.0'
			},
			{
				capabilities: {
					tools: {}
				}
			}
		)

		this.setupHandlers()

		// 错误处理
		this.server.onerror = error => console.error('[MCP Error]', error)
	}

	private setupHandlers() {
		console.log('Setting up request handlers...')
		this.server.setRequestHandler(ListToolsRequestSchema, async () => {
			console.log('Handling ListToolsRequestSchema...')
			return {
				tools: [
					{
						name: 'list_components',
						description: '列出 Meri UI 库中所有可用的组件',
						inputSchema: {
							type: 'object',
							properties: {}
						}
					},
					{
						name: 'get_component_doc',
						description: '获取特定组件的文档 (markdown)',
						inputSchema: {
							type: 'object',
							properties: {
								componentName: {
									type: 'string',
									description: "组件名称 (例如 'm-button', 'm-input')"
								}
							},
							required: ['componentName']
						}
					},
					{
						name: 'get_component_style',
						description: '获取特定组件的样式文件',
						inputSchema: {
							type: 'object',
							properties: {
								componentName: {
									type: 'string',
									description: "组件名称 (例如 'm-button', 'm-input')"
								}
							},
							required: ['componentName']
						}
					},
					{
						name: 'get_component_code',
						description: '获取特定组件的源代码',
						inputSchema: {
							type: 'object',
							properties: {
								componentName: {
									type: 'string',
									description: "组件名称 (例如 'm-button', 'm-input')"
								}
							},
							required: ['componentName']
						}
					}
				]
			}
		})

		this.server.setRequestHandler(CallToolRequestSchema, async request => {
			switch (request.params.name) {
				case 'list_components': {
					return await this.handleListComponents()
				}
				case 'get_component_doc': {
					const args = request.params.arguments as { componentName: string }
					if (!args.componentName) {
						throw new McpError(ErrorCode.InvalidParams, '缺少 componentName 参数')
					}
					return await this.handleGetComponentDoc(args.componentName)
				}
				case 'get_component_code': {
					const args = request.params.arguments as { componentName: string }
					if (!args.componentName) {
						throw new McpError(ErrorCode.InvalidParams, '缺少 componentName 参数')
					}
					return await this.handleGetComponentCode(args.componentName)
				}
				case 'get_component_style': {
					const args = request.params.arguments as { componentName: string }
					if (!args.componentName) {
						throw new McpError(ErrorCode.InvalidParams, '缺少 componentName 参数')
					}
					return await this.handleGetComponentStyle(args.componentName)
				}
				default:
					throw new McpError(ErrorCode.MethodNotFound, `未知工具: ${request.params.name}`)
			}
		})
	}

	private async handleListComponents() {
		try {
			const entries = await fs.readdir(COMPONENTS_DIR, { withFileTypes: true })
			const components = entries
				.filter(entry => entry.isDirectory())
				.map(entry => entry.name)
				.filter(name => !['utils', 'styles', 'hooks'].includes(name)) // 简单的过滤

			return {
				content: [
					{
						type: 'text',
						text: JSON.stringify(components, null, 2)
					}
				]
			}
		} catch (error: any) {
			return {
				content: [
					{
						type: 'text',
						text: `Error listing components: ${error.message}. Path looked at: ${COMPONENTS_DIR}`
					}
				],
				isError: true
			}
		}
	}

	private async handleGetComponentDoc(componentName: string) {
		const docPath = path.join(COMPONENTS_DIR, componentName, 'index.md')
		try {
			const rawContent = await fs.readFile(docPath, 'utf-8')
			const docDir = path.dirname(docPath)
			const content = await this.transformDemoBlocks(rawContent, docDir)
			return {
				content: [
					{
						type: 'text',
						text: content
					}
				]
			}
		} catch (error: any) {
			return {
				content: [
					{
						type: 'text',
						text: `Error reading documentation for ${componentName}: ${error.message}`
					}
				],
				isError: true
			}
		}
	}

	private async transformDemoBlocks(markdown: string, docDir: string): Promise<string> {
		const demoRegex = /<demo\b([^>]*)>([\s\S]*?)<\/demo>/gi
		let transformed = ''
		let lastIndex = 0
		let match: RegExpExecArray | null

		while ((match = demoRegex.exec(markdown)) !== null) {
			transformed += markdown.slice(lastIndex, match.index)
			const attrs = this.parseDemoAttributes(match[1] ?? '')
			const src = attrs['src']

			if (!src) {
				transformed += match[0]
				lastIndex = demoRegex.lastIndex
				continue
			}

			const resolvedPath = path.resolve(docDir, src)
			const relativePath = path.relative(docDir, resolvedPath).replace(/\\/g, '/')
			const title = attrs['title']?.trim()
			const desc = attrs['desc']?.trim()

			try {
				const code = await fs.readFile(resolvedPath, 'utf-8')
				const snippet: string[] = []
				snippet.push(`<!-- demo: ${relativePath} -->`)
				if (title) {
					snippet.push(`**${title}**`)
				}
				if (desc) {
					snippet.push(`> ${desc}`)
				}
				snippet.push('```vue')
				snippet.push(code.trim())
				snippet.push('```')
				transformed += snippet.filter(Boolean).join('\n') + '\n'
			} catch (error: any) {
				transformed += `> 无法读取 demo 源码 (${src}): ${error.message}\n`
			}

			lastIndex = demoRegex.lastIndex
		}

		transformed += markdown.slice(lastIndex)
		return transformed
	}

	private parseDemoAttributes(attrString: string): Record<string, string> {
		const attributes: Record<string, string> = {}
		const attrRegex = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
		let match: RegExpExecArray | null

		while ((match = attrRegex.exec(attrString)) !== null) {
			const name = match[1]
			const value = match[2] ?? match[3] ?? match[4] ?? ''
			attributes[name] = value
		}

		return attributes
	}

	private async handleGetComponentCode(componentName: string) {
		const srcDir = path.join(COMPONENTS_DIR, componentName, 'src')
		try {
			// 检查 src 目录是否存在
			await fs.access(srcDir)

			const files = await this.readDirRecursive(srcDir)
			const codeContents = []

			for (const file of files) {
				// 只读取 ts, tsx, js, less, css 文件
				if (/\.(ts|tsx|js|less|css)$/.test(file)) {
					const content = await fs.readFile(file, 'utf-8')
					const relativePath = path.relative(srcDir, file)
					codeContents.push(`// File: src/${relativePath}\n${content}`)
				}
			}

			if (codeContents.length === 0) {
				return {
					content: [{ type: 'text', text: `No source files found in src directory for ${componentName}` }]
				}
			}

			return {
				content: [
					{
						type: 'text',
						text: codeContents.join('\n\n')
					}
				]
			}
		} catch (error: any) {
			// 尝试读取根目录下的 index.ts 如果 src 不存在 (虽然不太常见)
			try {
				const indexPath = path.join(COMPONENTS_DIR, componentName, 'index.ts')
				const content = await fs.readFile(indexPath, 'utf-8')
				return {
					content: [{ type: 'text', text: `// File: index.ts\n${content}` }]
				}
			} catch (e) {
				return {
					content: [
						{
							type: 'text',
							text: `Error reading source code for ${componentName}: ${error.message}`
						}
					],
					isError: true
				}
			}
		}
	}

	private async handleGetComponentStyle(componentName: string) {
		const componentStyleDir = path.join(COMPONENTS_DIR, componentName, 'styles')
		const themeStylePath = path.resolve(PROJECT_ROOT, 'packages/theme/styles', `${componentName}.less`)
		const styleContents = []

		// 1. Try component directory
		try {
			await fs.access(componentStyleDir)
			const files = await this.readDirRecursive(componentStyleDir)
			for (const file of files) {
				if (/\.(less|css|scss)$/.test(file)) {
					const content = await fs.readFile(file, 'utf-8')
					const relativePath = path.relative(componentStyleDir, file)
					styleContents.push(
						`// File: packages/components/${componentName}/styles/${relativePath}\n${content}`
					)
				}
			}
		} catch (e) {
			// Ignore
		}

		// 2. Try theme directory (styles/xxx.less)
		try {
			await fs.access(themeStylePath)
			const content = await fs.readFile(themeStylePath, 'utf-8')
			styleContents.push(`// File: packages/theme/styles/${componentName}.less\n${content}`)
		} catch (e) {
			// Ignore
		}

		// 3. Try theme root (packages/theme/xxx.less or .css)
		if (['index', 'theme', 'tools'].includes(componentName)) {
			try {
				const themeRootFile = path.resolve(PROJECT_ROOT, 'packages/theme', `${componentName}.less`)
				await fs.access(themeRootFile)
				const content = await fs.readFile(themeRootFile, 'utf-8')
				styleContents.push(`// File: packages/theme/${componentName}.less\n${content}`)
			} catch (e) {}
			try {
				const themeRootFileCss = path.resolve(PROJECT_ROOT, 'packages/theme', `${componentName}.css`)
				await fs.access(themeRootFileCss)
				const content = await fs.readFile(themeRootFileCss, 'utf-8')
				styleContents.push(`// File: packages/theme/${componentName}.css\n${content}`)
			} catch (e) {}
		}

		if (styleContents.length === 0) {
			return {
				content: [
					{
						type: 'text',
						text: `No style files found for ${componentName} in ${componentStyleDir} or packages/theme`
					}
				],
				isError: true
			}
		}

		return {
			content: [
				{
					type: 'text',
					text: styleContents.join('\n\n')
				}
			]
		}
	}

	private async readDirRecursive(dir: string): Promise<string[]> {
		const entries = await fs.readdir(dir, { withFileTypes: true })
		const files = await Promise.all(
			entries.map(async entry => {
				const res = path.resolve(dir, entry.name)
				return entry.isDirectory() ? this.readDirRecursive(res) : res
			})
		)
		return Array.prototype.concat(...files)
	}

	async run() {
		const transport = new StdioServerTransport()
		await this.server.connect(transport)
		console.error('Meri UI MCP Server running on stdio')
	}
}

const server = new MeriUiServer()
server.run()
