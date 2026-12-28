# Human Atlas 中文版

Human Atlas 中文版是一个交互式 3D 人体解剖探索工具，基于开源项目 [ashemag/human-atlas](https://github.com/ashemag/human-atlas) 制作。它使用 React、Three.js 和 shadcn/ui，可以把 BodyParts3D 成年男性参考人体拆成 **2,234 个可单独点选的网格**，按 **15 个人体系统**查看，并搜索 **3,432 个命名概念**。

> 这是基础中文版：界面、按钮、菜单、人体系统名称、搜索提示、详情面板标签、加载与错误提示已翻译为简体中文；具体解剖结构名称仍保留英文，方便与英文教材和数据源对照。系统概览和少量重点器官说明已提供中文版本。

## 功能

- 旋转、缩放人体模型，并直接点选解剖结构。
- 按人体系统显示或隐藏图层，也可使用“全部”“骨骼”“内脏”预设。
- 使用拆解滑杆，把完整人体逐步展开为分离的结构清单。
- 按英文解剖名称或来源编号搜索结构。
- 单独查看已选结构，或恢复显示其周围结构。
- 支持正面、侧面、背面和四分之三视角，以及自动旋转和重置。
- 针对手机浏览器提供紧凑的控制面板和详情面板。

## 本地运行

需要 Node.js 22.13 或更高版本。不需要 API 密钥或账号。

```sh
npm ci
npm run dev
```

然后打开 <http://localhost:3016>。

构建静态网站：

```sh
npm run build
```

构建结果位于 `dist/`。

## 检查与验证

```sh
npm run check
node scripts/validate-atlas.mjs
node scripts/validate-interactions.mjs
npm run build
```

验证内容包括模型网格缓冲区、名称与概念映射、桌面和手机比例下的拆解布局、搜索与详情查看约定，以及点按和拖动的区分。真实手机的性能和多点触控体验仍建议在目标设备上复核。

## 解剖数据

当前查看器使用 **BodyParts3D 4.0** 成年男性参考解剖数据，数据许可证为 **CC BY 4.0**。该模型不能代表全部人体结构或个体差异。来源网格与命名概念并不完全等同：一个命名概念可以包含多个网格。

为保证浏览器性能，几何数据经过简化，但保留了全部来源网格。打包模型包含 2,288,268 个三角形；浏览器首次加载需要下载约 **33 MB** 的压缩几何数据，建议在 Wi-Fi 环境下打开。完整署名、来源链接和数据处理说明见 [public/ATTRIBUTION.md](public/ATTRIBUTION.md)。

本项目是教学探索工具，不是医学诊断或手术工具。

## 工作原理

几何数据被合并为批次，并通过每个结构对应的 GPU 纹理控制位移、可见性和选择状态；组件几何用于准确点选。拆解布局只排列当前可见部件。场景仅在发生变化时更新渲染，因此无需为数千个部件分别发出绘制调用，也能保持旋转控制流畅。

可选的 WebMCP 工具可在兼容浏览器中提供解剖搜索和查看能力；不使用这些工具时，可见界面仍可正常工作。

## 重新生成几何数据

仓库已经包含可直接在浏览器中使用的几何数据，通常不需要重新生成。如需重建，请取得 BodyParts3D 官方 OBJ 压缩包和英文元数据表，准备概念关联与显示系统映射，然后依次运行：

```sh
python scripts/convert-anatomy.py
node scripts/optimize-anatomy.mjs
node scripts/compress-models.mjs
```

几何简化时，每个结构使用 0.2% 的相对误差上限。

## 部署

可以将本仓库作为 Vite 项目导入 Vercel。仓库中的 `vercel.json` 已配置 `npm ci`、`npm run build` 和 `dist` 输出目录。也可以把构建后的 `dist/` 部署到任意静态网站托管服务。

请注意，模型文件体积较大。部署平台需要允许提供 `public/models/` 中的 JSON、二进制模型和 gzip 模型文件，并正确返回相应的内容类型或编码。

## 许可证与署名

- 原项目应用代码采用 [MIT License](LICENSE)，版权归原作者 ashemag 所有；本中文版保留原许可证和版权声明。
- 解剖数据来自 BodyParts3D，© The Database Center for Life Science，采用 CC BY 4.0 许可证。再分发或改编时必须保留署名，详见 [public/ATTRIBUTION.md](public/ATTRIBUTION.md)。
- 第三方依赖保留各自的许可证。

提交问题或拉取请求时，请附上复现步骤，以及浏览器和设备信息。
