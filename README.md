# 网安灯塔

[打开网站](https://view-lxf.github.io/)

一个中文网络安全导航站，收录安全资讯、入门课程、防护指南和标准规范。使用原生 HTML、CSS 和 JavaScript，直接由 GitHub Pages 发布。

## 新手学堂

[课程目录](https://view-lxf.github.io/#learn) · [开始或继续学习](https://view-lxf.github.io/learn.html) · [学习手册 PDF](https://view-lxf.github.io/downloads/study-guide.pdf) · [练习包 ZIP](https://view-lxf.github.io/downloads/study-examples.zip)

| 章节 | 课程内容 |
| --- | --- |
| [基础入门](https://view-lxf.github.io/learn.html#basics) | 从网址和 HTTPS 开始，了解账号保护、权限、更新、文件校验、备份和日志 |
| [安装教程](https://view-lxf.github.io/learn.html#install) | 7-Zip、Firefox、Chrome、Edge、KeePassXC、Bitwarden、微软身份验证器与 Duplicati |
| [案例练习](https://view-lxf.github.io/learn.html#practice) | 消息核实、图片隐私、文件恢复、头像上传、附件授权、日志脱敏和回归验收 |

每章 8 课，每课末尾有一道自测。答对后记录完成状态，点击“继续学习”进入第一节未完成的课。案例可先独立作答，再展开参考答案。清除学习进度只影响课程记录。

29 页手册含可点击目录、每课自测题和分章解析。练习包收录两版虚构笔记、事件记录、日志片段、JUnit 报告、文件校验表和说明。解压到空文件夹即可阅读。可从[文件校验](https://view-lxf.github.io/learn.html#hash-check)和[报告解读](https://view-lxf.github.io/learn.html#read-tests)开始练习。

下载文件的 SHA-256 校验值如下。

```text
00401cdf8ebd690c690095770dce957a32984ef3b704bc40e04c20d44c355358  study-guide.pdf
7ec02c786fbb60bbb5b25117e8249de35dffc9e14d3a40545193ce0252c51ef9  study-examples.zip
```

## 下载中心

[访问下载中心](https://view-lxf.github.io/#downloads) · [下载 security-fix.zip](https://view-lxf.github.io/downloads/security-fix.zip)

在首页「软件工具速查」直接打开工具官网，或在下载中心按用途筛选。分类地址可单独分享。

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

**security-fix** 是用于跟进已知安全修复工单的 Codex Skill。它可以对照 JUnit XML 核实测试结果，记录进度并生成中文交接报告。下载包内含 9 个文件，大小为 22,434 字节。在下载中心点「校验下载文件」可在本机比对 ZIP 原文件。

```text
6d7a990dea6a933d9695e6c802411214610244c24b65ad3ec5700f2942cd7772  security-fix.zip
```

1. 解压并检查文件，按 [Codex 官方文档](https://developers.openai.com/codex/skills/) 将整个 `security-fix` 目录放入项目的 `.agents/skills/` 下。
2. 确认存在 `.agents/skills/security-fix/SKILL.md`，在 Codex 中打开该项目，输入 `$security-fix` 调用。
3. 如需单独统计已有 JUnit 文件，在解压得到的 Skill 目录使用 Python 3.9 或以上版本运行 `python scripts/junit.py --summary results.xml`，把文件名替换成实际路径。

第三方软件入口指向各自官网或官方文档。本站不托管第三方安装包。

## 使用

- 按 `/` 搜索所有分类和个人网址，按 `Esc` 清除搜索。也可切换到百度、必应或 Google。
- 点击星标收藏站点或工具。用「添加网址」添加个人链接，在「我的收藏」里点铅笔编辑或删除。
- 收藏、个人链接、学习进度和配色使用浏览器的 localStorage，仅保存在本机当前浏览器。清除站点数据会同时删除这些设置。
- 文件 SHA-256 校验、JSON 格式化、Unix 时间戳转换和文本统计都在浏览器本地执行。单个文件最大 128 MB。

## 维护导航

编辑 [catalog.js](catalog.js) 后提交到 `main` 分支即可更新线上内容。每个分类中一行代表一个条目，字段依次为唯一 ID、名称、简介、图标、网址、可选搜索词。请保留已有条目的 ID，以便继续关联收藏。

```js
['example', '示例站点', '一句话简介', 'globe', 'https://example.org/', '关键词']
```

要在首页推荐某个条目，将它的 ID 加入 `featured` 列表。公开目录只放可公开分享的链接，个人链接可在网页内添加。

软件条目在 `softwareGroups` 中维护，在搜索词后加上“产品官网”“官方下载”或“使用文档”等入口类型。首页索引、分类数量和搜索列表会自动更新。

[lessons.js](lessons.js) 提供课程正文、题目、解析和资料链接。每课使用唯一的 `id` 生成可分享地址与收藏记录。安装教程的 `app` 对应软件条目 ID。课程更新后请同步更新离线手册及相关校验值。

## 本地预览

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，浏览器打开 [本地站点](http://127.0.0.1:8000/)。无需构建。Pages 从 `main` 分支根目录发布。

## 素材

日间和夜间插画由 OpenAI 图像生成工具制作。图标来自 Lucide、Simple Icons 和本站自绘图形，各品牌名称及标志归相应权利人。时钟使用 Outfit 字体。许可信息见 [图标声明](assets/NOTICE.txt) 和 [字体许可](assets/outfit-license.txt)。
