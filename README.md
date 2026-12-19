# SECURITY

[学习文库](https://view-lxf.github.io/) · [工具导航](https://view-lxf.github.io/#downloads) · [练习文件](https://view-lxf.github.io/#samples) · [参考资料](https://view-lxf.github.io/#reading) · [收藏](https://view-lxf.github.io/#saved)

SECURITY 是一个中文网络安全学习站。打开篇名即可在网页阅读。选「PDF」查看单篇讲义，可放大、选择文字和下载原件。练习文件和项目说明也能单独阅读。

## 文库

| 分类 | 内容 |
| --- | --- |
| [基础入门](https://view-lxf.github.io/#learn/basics) | 网页与 HTTPS、账号保护、应用权限、文件校验、备份与日志 |
| [安装教程](https://view-lxf.github.io/#learn/install) | 7-Zip、Firefox、Chrome、Edge、KeePassXC、Bitwarden、微软身份验证器和 Duplicati |
| [案例练习](https://view-lxf.github.io/#learn/practice) | 消息核实、图片隐私、文件还原、头像上传规则、附件授权、日志脱敏和回归验收 |
| [练习文件](https://view-lxf.github.io/#samples) | 两版示例笔记、校验清单、事件记录、日志、JUnit 报告和单文件解压示例 |
| [项目文档](https://view-lxf.github.io/#learn/project) | security-fix 的使用说明、修复与验收、测试报告和项目台账 |

以[读懂一条事件记录](https://view-lxf.github.io/#lesson/event-time)为例，先打开[事件表格](https://view-lxf.github.io/#file/events.csv)找到同一任务的几条记录，关掉预览后回到课程继续答题。也可以只看[这篇的原版讲义](https://view-lxf.github.io/#pdf/event-time)。练习数据均为虚构内容。

基础、安装和案例各有 8 课。答对自测后会标记完成。[继续学习](https://view-lxf.github.io/#lesson/resume)打开第一节未完成的课。右上角「更多选项」中保留了[旧版手册](https://view-lxf.github.io/#pdf/handbook)，也可查看[旧版练习说明](https://view-lxf.github.io/#file/old-notes)。

## 阅读与显示

- 在阅读页点「目录」可在 24 课和 4 篇项目文档间跳转。点链接图标复制当前篇的地址。预览文件时，点右上角的下载图标可另存一份。
- 顶栏的太阳和月亮可随时切换明暗。首次打开默认使用浅色，以后沿用上次选择。网页正文和练习文件跟随主题，PDF 保留原始纸面。
- 打开网站或刷新时会播放约 3 秒的无声开场动画。点击画面或按 Esc 可以跳过。在「更多选项 → 显示设置」中可以关闭动画、重播或清除学习进度。系统选择减少动态效果时会跳过自动播放。

## 工具导航

[软件目录](https://view-lxf.github.io/#downloads) · [实用工具](https://view-lxf.github.io/#tools) · [security-fix 项目文档](https://view-lxf.github.io/#skill/overview) · [下载 security-fix.zip](https://view-lxf.github.io/downloads/security-fix.zip)

在软件目录中按用途筛选。点名称进入产品官网或官方文档，站内有安装教程的条目会显示单独入口。分类地址可分享。

| 分类 | 部分工具 |
| --- | --- |
| [虚拟化与容器](https://view-lxf.github.io/#downloads/virtual) | VMware Workstation、Docker Desktop、WSL、kubectl |
| [网络与浏览器](https://view-lxf.github.io/#downloads/network) | Wireshark、Firefox、Chrome、Edge |
| [系统防护](https://view-lxf.github.io/#downloads/protection) | Defender、防火墙、BitLocker、KeePassXC、Bitwarden、Duplicati |
| [日志与诊断](https://view-lxf.github.io/#downloads/diagnostics) | 事件查看器、Process Explorer、WinDbg |
| [文件与磁盘](https://view-lxf.github.io/#downloads/files) | 7-Zip、DiskGenius、Rufus、Ventoy |
| [开发环境](https://view-lxf.github.io/#downloads/development) | Python、Java JDK、Git、PowerShell |
| [部署与维护](https://view-lxf.github.io/#downloads/maintenance) | phpStudy、Navicat Premium、MySQL、NGINX |

## 安全修复与回归验证

**security-fix** 是用于跟进已知安全修复工单的 Codex Skill。它可以对照 JUnit XML 核实测试结果，记录进度并生成中文交接报告。下载包内含 9 个文件，大小为 22,434 字节。在项目文档中点「安装与使用 → 校验文件」可在本机比对 ZIP 原文件。

```text
6d7a990dea6a933d9695e6c802411214610244c24b65ad3ec5700f2942cd7772  security-fix.zip
```

1. 解压并检查文件，按 [Codex 官方文档](https://developers.openai.com/codex/skills/) 将整个 `security-fix` 目录放入项目的 `.agents/skills/` 下。
2. 确认存在 `.agents/skills/security-fix/SKILL.md`，在 Codex 中打开该项目，输入 `$security-fix` 调用。
3. 如需单独统计已有 JUnit 文件，在解压得到的 Skill 目录使用 Python 3.9 或以上版本运行 `python scripts/junit.py --summary results.xml`，把文件名替换成实际路径。

第三方软件入口指向各自官网或官方文档。本站不托管第三方安装包。

## 使用

- 按 `/` 搜索文档正文、练习内容、站点与个人网址，按 `Esc` 清除搜索。也可切换到百度、必应或 Google。
- 点击星标收藏站点或工具。用「添加网址」添加个人链接，在「我的收藏」里点铅笔编辑或删除。
- 收藏、个人链接、学习进度和配色使用浏览器的 localStorage，仅保存在本机当前浏览器。清除站点数据会同时删除这些设置。
- 文件 SHA-256 校验、JSON 格式化、Unix 时间戳转换和文本统计都在浏览器本地执行。单个文件最大 128 MB。

## 维护导航

编辑 [catalog.js](catalog.js) 后提交到 `main` 分支即可更新线上内容。每个分类中一行代表一个条目，字段依次为唯一 ID、名称、简介、图标、网址、可选搜索词。请保留已有条目的 ID，以便继续关联收藏。

```js
['example', '示例站点', '一句话简介', 'globe', 'https://example.org/', '关键词']
```

软件条目在 `softwareGroups` 中维护，在搜索词后加上“产品官网”“官方下载”或“使用文档”等入口类型。目录和搜索列表会自动更新。

[lessons.js](lessons.js) 提供课程正文、题目、解析和资料链接。每课使用唯一的 `id` 生成可分享地址与收藏记录。安装教程的 `app` 对应软件条目 ID。单页讲义路径为 `downloads/lessons/<id>.pdf`。`files` 数组列出本课用到的样本文件名，文件位于 `downloads/samples/`，预览内容来自 [samples.js](samples.js)。更新课程时请同步更新对应讲义。

[guide.js](guide.js) 收录与发布包一致的项目说明。更新时请仅使用已审核的本地文档，保持站内章节链接有效。旧版的 `learn.html#课程ID` 链接会跳转到对应正文。

## 本地预览

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，浏览器打开[本地站点](http://127.0.0.1:8000/)。无需构建。GitHub Pages 从 `main` 分支根目录发布。

## 素材与许可

- 盾牌标志和开场动画用 SVG、Canvas 与 CSS 绘制，点阵地球以 [Natural Earth 陆地数据](https://www.naturalearthdata.com/about/terms-of-use/) 为基础，仅显示地形轮廓。图标来源见[图标声明](assets/NOTICE.txt)。
- 英文站名使用 [Cinzel](assets/cinzel-license.txt)，中文标题使用 [Noto Serif SC 字形子集](assets/serif-license.txt)，正文的拉丁字母和数字使用 [Outfit](assets/outfit-license.txt)。
- 原版预览使用 [Mozilla PDF.js](https://github.com/mozilla/pdf.js) 6.5.438，遵循 [Apache 2.0 许可](assets/pdfjs-license.txt)。渲染组件与工作线程均由本站托管，打开 PDF 时才加载。
