# Python 教程

基于 [VitePress](https://vitepress.dev/) 的 **Python 中文教程** 静态站点，定位是从零到实战的学习路线。文档以 Markdown 编写，静态资源放在 `public/`。

## 教程结构

与侧边栏一致，大致分为五块：

1. **Python 简介与环境搭建** — 语言概览、安装、开发环境、Hello World  
2. **Python 语法基础** — 关键字、变量、数据类型、运算符、字符串与缩进等  
3. **Python 数据结构** — 列表、元组、字典、集合、循环  
4. **Python 进阶语法** — 函数、控制流、模块、生成器、作用域等  
5. **Python 扩展知识** — 命令行与环境变量、面向对象、异常处理等  

## 环境要求

- Node.js 18+（推荐 LTS）

## 本地开发

```bash
npm install
npm run docs:dev
```

浏览器访问终端里提示的本地地址（一般为 `http://localhost:5173/`）。

## 构建

```bash
npm run docs:build
```

产物输出在 **`.vitepress/dist/`**（`config.mts` 中 `outDir`）。站点配置了 `base: /python/`，用于部署到子路径。Ansible 部署前可在 **`.vitepress`** 下打 **`dist.tar.gz`**，或直接 **`npm run docs:pack`**。

本地预览构建结果：

```bash
npm run docs:preview
```

## 目录说明

| 路径 | 说明 |
| --- | --- |
| `index.md` | 首页 |
| `guide/`、`basics/`、`advanced/`、`data-type/`、`extended/` | 教程章节 |
| `public/` | 图片等静态资源；Markdown 中建议使用 `../public/文件名` 以便 GitHub 与 VitePress 均能解析 |
| `.vitepress/config.mts` | 站点标题、导航、侧边栏、`base` 等配置 |

## 部署

若你使用仓库中的 Ansible 脚本，可参考 [deploy/ansible/README.md](deploy/ansible/README.md)：先 **`npm run docs:build`**，再在 **`.vitepress`** 下执行 **`tar -czf dist.tar.gz dist`**，或使用 **`npm run docs:pack`**，然后 **`ansible-playbook`**（读取 **`.vitepress/dist.tar.gz`**）。

**线上仍是旧页面时**，常见原因：

1. **构建失败**：先本地执行 `npm run docs:build`，必须成功结束；失败时不会更新 **`.vitepress/dist/`**，不要继续上传旧包。
2. **上传错目录**：手动上传用 **`.vitepress/dist/`** 内文件；用 Ansible 时先打成 **`.vitepress/dist.tar.gz`**（见部署说明）。
3. **缓存**：浏览器强刷或关 CDN 缓存；Nginx 若对 HTML 做了长期缓存，可缩短 `index.html` 的缓存时间。

## 许可证

ISC（见 `package.json`）。
