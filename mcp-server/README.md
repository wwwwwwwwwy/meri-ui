# Meri UI MCP 服务

这是一个针对 Meri UI 组件库的 MCP (Model Context Protocol) 服务。它允许 AI 助手直接访问组件文档和源代码。

## 安装

1. 进入此目录：
   ```bash
   cd mcp-server
   ```

2. 安装依赖：
   ```bash
   npm install
   # 或者
   pnpm install
   ```

3. 构建服务：
   ```bash
   npm run build
   ```

## Claude Desktop / MCP 客户端配置

将以下配置添加到您的 MCP 客户端设置中（例如 `claude_desktop_config.json`）：

```json
{
  "mcpServers": {
    "meri-ui": {
      "command": "node",
      "args": ["/absolute/path/to/meri-ui/mcp-server/dist/index.js"]
    }
  }
}
```

请确保将 `/absolute/path/to/meri-ui/mcp-server/dist/index.js` 替换为您机器上的实际绝对路径。

## VS Code 使用指南

在 VS Code 中使用此服务，建议安装支持 MCP 的插件，例如 **Cline** 或 **Roo Code**。

### 配置 Cline / Roo Code

1. 安装插件 (例如 `Cline`)
2. 打开插件设置 (`Command` + `,` -> 搜索 Cline -> MCP Servers)
3. 编辑 MCP 配置文件 (通常位于 `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json`)，添加以下内容：

```json
{
  "mcpServers": {
    "meri-ui": {
      "command": "node",
      "args": ["d:/code/meri-ui/mcp-server/dist/index.js"]
    }
  }
}
```

*注意：请根据您的实际路径调整 `args` 中的路径。*

## 可用工具

- **`list_components`**: 列出库中所有可用的组件。
- **`get_component_doc`**: 获取特定组件的 Markdown 文档。
  - 参数: `componentName` (字符串)
- **`get_component_code`**: 获取特定组件的源代码 (TypeScript/Less)。
  - 参数: `componentName` (字符串)
