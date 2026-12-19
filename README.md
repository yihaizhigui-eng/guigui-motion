# 龟龟动效 GuiguiMotion

使用 React 和 Remotion 制作中文视频动效。内含三个可编辑合成，可在浏览器预览时间轴、修改文案与镜头、导出静帧或视频。

**分类**　动效模板　·　公开源码　·　主分支 `main`

## 获取代码

在准备存放项目的目录打开 PowerShell。已安装 Git 就能克隆。只想读源码，可在仓库首页点 Code → Download ZIP。

```powershell
git clone https://github.com/yihaizhigui-eng/guigui-motion.git
cd guigui-motion
```

## 启动与导出

使用 Node.js 22 或 24 和 npm。建议安装 Chrome。第一次渲染时如果没有合适的浏览器，Remotion 可能提示下载。

```powershell
npm ci
npm run dev
```

按终端提示打开 Remotion Studio，选中合成并拖动时间轴。三个合成都是 1920×1080、每秒 30 帧。`TradeInk` 有 122 帧，`Hero` 有 67 帧，`Gift` 有 100 帧。文字使用本机中文字体，换电脑后字宽可能不同。

## 修改一个镜头

从 `src/index.jsx` 的 `Root` 找到要改的合成。修改相应 JSX 里的文案、颜色、位置和关键帧。共享图形和开场组件还可参考 `src/shared.jsx` 和 `src/opening.jsx`。新增合成时使用唯一标识，设置时长，再用下面的命令查看导出的尺寸。

```powershell
npm test
npm run list
npm run still
npm run render
```

静帧写到 `out/preview.png`，默认视频写到 `out/trade.mp4`。导出其他合成时可以指定名称和输出文件。

```powershell
npx remotion render src/index.jsx Hero out/hero.mp4
```

如果已装 Chrome 且命令找不到浏览器，可在脚本后追加 `-- --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"`，按实际路径修改。原稿中的个人素材、字体文件和成片不随仓库分发。

## 怎么继续开发

可以先在 GitHub 上点 **Fork** 建立自己的副本，再将下方拉取命令中的账号换成你的账号。向原项目提交修改时，从自己的分支发起 Pull Request。

```powershell
git switch main
git pull --ff-only
git switch -c dev/my-change
```

改完后运行上面的测试，确认实际修改，再提交本次需要的文件。下面用修改说明书举例，改代码时把文件名换成对应的源码路径。

```powershell
git status --short
git add -- README.md
git diff --cached
git commit -m "补充中文开发步骤"
git push -u origin HEAD
```

`git pull --ff-only` 只会在能直接前进时更新。遇到本地修改或分支分叉先保留自己的工作，避免覆盖。从 ZIP 下载的文件没有 Git 历史，长期开发建议一开始使用 git clone。

[六项目入口与批量拉取](https://github.com/yihaizhigui-eng/shuying-desktop/tree/main/tools/workspace) · [参与开发](CONTRIBUTING.md) · [更新说明](更新说明.md) · [安全说明](SECURITY.md)

## 使用许可

本项目自有代码按 [MIT 许可证](LICENSE) 开放。Remotion 框架另有[使用条款](https://www.remotion.dev/license)，团队或商业使用前请确认适用条件。字体、音效和其他外部素材由使用者自行取得授权。
