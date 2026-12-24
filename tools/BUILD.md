# 主页维护

这个目录所属的工程用于 [waitter-01 的 GitHub 主页](https://github.com/waitter-01)。根目录的 README.md 直接引用 assets 中的图片。所有动画都在 SVG 内播放，无需托管站点。手机布局在视窗宽度不超过 670 像素时启用。系统设置为减少动态效果时，插图保持静止。

## 本地构建

在工程根目录使用 Node.js 24 运行以下命令。只重新生成图片可省略第一行，使用已有的日历快照。

```sh
node scripts/fetch-activity.mjs
node scripts/render.mjs
```

- 封面使用内置 ImageGen 生成的航空概念图，经 JPEG 编码保存为 data/cover.jpg。飞机是视觉示意，和项目里的六旋翼不同。
- scripts/hero.mjs 控制封面。scripts/systems.mjs 控制技术插图。scripts/projects.mjs 绘制两个项目入口，实际链接位于 README.md。
- scripts/flight.mjs 使用 data/activity.json 绘制周贡献曲线。圆点代表每周合计，曲线用于连接数据点。横轴使用各周周日日期，最后一周只统计至快照日。贡献数据来自 [GitHub 公开日历](https://github.com/users/waitter-01/contributions)。背景山脉、飞机和航迹是装饰。
- .github/workflows/refresh.yml 配置每日 UTC 01:17 自动检查，也支持手动运行。周统计不变时保留上次快照日期，避免产生空提交。公开日历不可用或格式变化时保留已有快照，工作流会报告错误。
- 更新贡献图时，工作流先提交日历和插图，再用 `node scripts/pin-activity.mjs` 将 README 中的三张贡献图指向刚生成的提交，最后提交 README 并一起推送。手动维护贡献图时也按此顺序操作，确保访客刷新主页后读取新图。

## 更新文字轮廓

字体轮廓缓存保存在 data/lettering.json，生成图片无需额外安装字体。增加新汉字后若构建报缺字，可用以下可选步骤重建缓存。三个字体的许可文件在 tools/licenses 中。

```sh
python -m pip install fonttools
npm install --no-save --no-package-lock @fontsource/space-grotesk @fontsource/ibm-plex-mono @fontsource/noto-sans-sc
python tools/lettering.py node_modules
node scripts/render.mjs
```

