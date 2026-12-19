// 工具分组使用稳定 ID，供分类链接、全站搜索和收藏共用。
// 条目依次是 ID、名称、用途、图标、官方网站、搜索别名和入口类型。
const softwareGroups = [
  ['virtual', '虚拟化与容器', 'boxes', [
    ['vmware', 'VMware Workstation', '在电脑上运行和管理虚拟机', 'vmware', 'https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion', 'VMware Workstation Pro 虚拟机 VM 虚拟化 博通 Broadcom', '产品官网'],
    ['docker-desktop', 'Docker Desktop', '管理本地容器、镜像和卷', 'docker', 'https://www.docker.com/products/docker-desktop/', '容器 Docker Compose', '产品官网'],
    ['wsl', 'WSL', 'Windows 上的 Linux 子系统', 'linux', 'https://learn.microsoft.com/zh-cn/windows/wsl/install', 'WSL2 微软 子系统', '安装文档'],
    ['kubectl', 'kubectl', 'Kubernetes 集群管理客户端', 'kubernetes', 'https://kubernetes.io/zh-cn/docs/tasks/tools/install-kubectl-windows/', 'k8s 命令行 Windows', '安装文档']
  ]],
  ['network', '网络与浏览器', 'globe', [
    ['wireshark', 'Wireshark', '网络诊断与离线流量分析', 'wireshark', 'https://www.wireshark.org/download.html', '协议 网络分析 PCAP 网络诊断 抓包文件 网络故障排查', '官方下载'],
    ['firefox-app', 'Firefox 浏览器', '浏览网页与管理跟踪保护', 'firefox', 'https://www.firefox.com/zh-CN/', '火狐 Mozilla 隐私', '产品官网'],
    ['chrome', 'Google Chrome', '网页兼容性与浏览器调试', 'chrome', 'https://www.google.cn/chrome/', '谷歌浏览器 DevTools', '产品官网'],
    ['edge', 'Microsoft Edge', '浏览器下载与隐私设置', 'edge', 'https://www.microsoft.com/zh-cn/edge/download', '微软 浏览器', '官方下载']
  ]],
  ['protection', '系统防护', 'shield-check', [
    ['defender', '微软 Defender', '系统防病毒与设备保护', 'defender', 'https://www.microsoft.com/zh-cn/windows/comprehensive-security', 'Microsoft Windows 安全中心 杀毒', '产品官网'],
    ['firewall', 'Windows 防火墙', '系统防火墙与访问规则', 'firewall', 'https://learn.microsoft.com/zh-cn/windows/security/operating-system-security/network-security/windows-firewall/', '微软 网络防护 firewall', '使用文档'],
    ['bitlocker', 'BitLocker', 'Windows 驱动器加密指南', 'disk', 'https://learn.microsoft.com/zh-cn/windows/security/operating-system-security/data-protection/bitlocker/', '微软 磁盘 文件保护', '使用文档'],
    ['smartscreen', 'SmartScreen', '应用和浏览器的信誉保护', 'app-window', 'https://support.microsoft.com/zh-cn/windows/security/windows-security/app-browser-control-in-the-windows-security-app', 'Windows 微软 安全中心', '使用文档'],
    ['mrt', '微软 MSRT', 'Windows 恶意软件删除工具', 'shield-plus', 'https://www.microsoft.com/zh-cn/download/details.aspx?id=9905', 'MRT Windows 杀毒 清理 微软', '官方下载'],
    ['tpm', 'TPM 管理', '受信任的平台模块与设备保护', 'cpu', 'https://learn.microsoft.com/zh-cn/windows/security/hardware-security/tpm/trusted-platform-module-overview', 'TPM 可信平台模块 Windows', '使用文档'],
    ['filehistory', '文件历史记录', '备份和还原文件的历史版本', 'history', 'https://support.microsoft.com/zh-cn/windows/experience/backup-recovery/backup-and-restore-with-file-history', 'File History Windows 恢复 备份', '使用文档'],
    ['recoverydrive', '恢复驱动器', 'Windows 系统恢复介质', 'save-drive', 'https://support.microsoft.com/zh-cn/windows/experience/backup-recovery/recovery-drive', 'Windows 恢复盘 U盘 备份', '使用文档'],
    ['keepassxc', 'KeePassXC', '离线保存和管理个人密码库', 'lock', 'https://keepassxc.org/download/', '密码管理器 本地 账户', '官方下载'],
    ['bitwarden', 'Bitwarden', '个人密码库与浏览器扩展', 'shield', 'https://bitwarden.com/download/', '密码管理器 账户 插件', '官方下载'],
    ['authenticator', '微软身份验证器', '移动端身份验证应用', 'user', 'https://support.microsoft.com/zh-cn/authenticator/download-microsoft-authenticator', 'Microsoft Authenticator 手机 MFA 双重验证 2FA', '安装文档'],
    ['duplicati', 'Duplicati', '文件备份与按版本恢复', 'save-drive', 'https://duplicati.com/download', '本地备份 数据还原', '官方下载']
  ]],
  ['diagnostics', '日志与诊断', 'activity', [
    ['eventviewer', '事件查看器', 'Windows 事件日志入门', 'events', 'https://learn.microsoft.com/zh-cn/shows/inside/event-viewer', '微软 Event Viewer Windows 日志', '官方视频'],
    ['procexp', 'Process Explorer', '查看进程和系统资源占用', 'chart-no-axes-combined', 'https://learn.microsoft.com/zh-cn/sysinternals/downloads/process-explorer', 'Sysinternals 进程管理 procexp', '官方下载'],
    ['windbg', 'WinDbg', 'Windows 崩溃与蓝屏诊断', 'monitor-cog', 'https://learn.microsoft.com/zh-cn/windows-hardware/drivers/debugger/', '转储 蓝屏 排错 BSOD', '安装文档'],
    ['bluescreenview', 'BlueScreenView', '整理蓝屏记录与错误代码', 'monitor-x', 'https://www.nirsoft.net/utils/blue_screen_view.html', 'NirSoft BSOD 迷你转储', '产品官网'],
    ['perfmon', '性能监视器', '跟踪系统负载和性能计数器', 'activity', 'https://learn.microsoft.com/zh-cn/windows-server/administration/windows-commands/perfmon', 'Windows perfmon 性能监控', '使用文档'],
    ['hwinfo', 'HWiNFO', '硬件清单与传感器读数', 'circuit-board', 'https://www.hwinfo.com/download/', '硬件检测 设备监控', '官方下载'],
    ['hwmonitor', 'HWMonitor', '监测温度、电压和风扇转速', 'thermometer', 'https://www.cpuid.com/softwares/hwmonitor.html', 'CPUID 硬件监控', '产品官网'],
    ['aida64', 'AIDA64', '硬件和系统信息报告', 'monitor-check', 'https://www.aida64.com/downloads', '硬件检测 系统诊断', '官方下载']
  ]],
  ['files', '文件与磁盘', 'hard-drive', [
    ['sevenzip', '7-Zip', '文件压缩、解压与校验', '7zip', 'https://www.7-zip.org/download.html', '7zip 压缩包', '官方下载'],
    ['everything', 'Everything', '快速找到本机文件与日志', 'everything', 'https://www.voidtools.com/zh-cn/downloads/', '搜索 voidtools 文件检索', '官方下载'],
    ['diskgenius', 'DiskGenius', '分区管理、数据恢复与备份', 'hard-drive', 'https://www.diskgenius.cn/', '硬盘 恢复 分区工具 DG', '产品官网'],
    ['crystaldiskinfo', 'CrystalDiskInfo', '查看硬盘健康状态和温度', 'heart-pulse', 'https://crystalmark.info/en/software/crystaldiskinfo/', 'S.M.A.R.T. SSD 机械硬盘', '产品官网'],
    ['rufus', 'Rufus', '用系统镜像制作启动 U 盘', 'usb', 'https://rufus.ie/zh/', 'USB ISO 启动盘 重装系统', '产品官网'],
    ['ventoy', 'Ventoy', '多系统镜像启动盘管理', 'disc-3', 'https://www.ventoy.net/cn/index.html', 'USB ISO U盘 多启动', '产品官网'],
    ['diskmgmt', 'Windows 磁盘管理', '检查分区、卷和驱动器号', 'layers', 'https://support.microsoft.com/zh-cn/windows/experience/storage-filemanagement/disk-management-in-windows', 'diskmgmt Windows 卷', '使用文档'],
    ['hdtune', 'HD Tune', '硬盘状态与读写性能检查', 'gauge', 'https://www.hdtune.com/download.html', '硬盘检测 性能', '官方下载'],
    ['wiztree', 'WizTree', '定位占用空间较大的文件', 'folder-tree', 'https://diskanalyzer.com/', '磁盘空间分析 大文件', '产品官网'],
    ['windirstat', 'WinDirStat', '按目录可视化磁盘空间', 'chart-pie', 'https://windirstat.net/', '文件统计 空间占用', '产品官网'],
    ['spacesniffer', 'SpaceSniffer', '用矩形树图浏览文件大小', 'panels-top-left', 'https://www.uderzo.it/main_products/space_sniffer/', '文件占用 空间分析', '产品官网'],
    ['crystaldiskmark', 'CrystalDiskMark', '硬盘与移动存储读写测速', 'chart-column', 'https://crystalmark.info/en/software/crystaldiskmark/', 'SSD 磁盘基准测试', '产品官网']
  ]],
  ['development', '开发环境', 'terminal', [
    ['vscode', 'Visual Studio Code', '编辑代码与阅读本地项目文档', 'file-code-2', 'https://code.visualstudio.com/download', 'VS Code 编辑器 微软 工作区信任', '官方下载'],
    ['python', 'Python', 'Windows 解释器与脚本环境', 'python', 'https://www.python.org/downloads/windows/', 'Python3 运行时 日志处理', '官方下载'],
    ['jdk', 'Java JDK', 'Java 应用开发与运行环境', 'coffee', 'https://www.oracle.com/cn/java/technologies/downloads/', 'Oracle Java开发工具包 JVM', '官方下载'],
    ['nodejs', 'Node.js', 'JavaScript 运行时与 npm', 'nodedotjs', 'https://nodejs.org/zh-cn/download', 'nodejs JS', '官方下载'],
    ['git', 'Git', 'Windows 版本管理与协作', 'git', 'https://git-scm.com/install/windows', 'Git for Windows 版本控制', '安装文档'],
    ['gh', 'GitHub CLI', '从终端管理仓库和发布版本', 'github', 'https://cli.github.com/', 'gh 命令行', '产品官网'],
    ['powershell', 'PowerShell', '跨平台自动化与本机维护', 'square-terminal', 'https://learn.microsoft.com/zh-cn/powershell/scripting/install/installing-powershell-on-windows', 'pwsh Windows 微软 终端', '安装文档'],
    ['terminal', 'Windows 终端', '集中使用多个命令行环境', 'terminal', 'https://learn.microsoft.com/zh-cn/windows/terminal/install', 'Windows Terminal WT', '安装文档'],
    ['winget', 'WinGet', 'Windows 软件包安装和更新', 'package', 'https://learn.microsoft.com/zh-cn/windows/package-manager/winget/', '包管理器', '使用文档']
  ]],
  ['maintenance', '部署与维护', 'server', [
    ['phpstudy', 'phpStudy', '本地 Web 开发环境管理', 'panels-top-left', 'https://www.xp.cn/', '小皮面板 PHP', '产品官网'],
    ['mysql', 'MySQL', '关系型数据库社区版', 'mysql', 'https://dev.mysql.com/downloads/mysql/', 'MySQL Community Server', '官方下载'],
    ['navicat', 'Navicat Premium', '多种数据库的图形化管理', 'database', 'https://www.navicat.com/cht/download/navicat-premium', '数据库 SQL', '官方试用版'],
    ['btpanel', '宝塔面板', '网站、数据库与服务器维护', 'server', 'https://docs.bt.cn/getting-started/quick-installation-of-bt-panel/', '宝塔 BT Panel BtSoft 运维', '安装文档'],
    ['php', 'PHP', '服务端脚本语言和发行版本', 'php', 'https://www.php.net/downloads.php', 'Web 运行环境', '官方下载'],
    ['httpd', 'Apache HTTPD', 'Web 服务器与版本说明', 'apache', 'https://httpd.apache.org/download.cgi', 'httpd Apache HTTP Server', '官方下载'],
    ['nginx', 'NGINX', 'Web 服务与反向代理', 'nginx', 'https://nginx.org/en/download.html', 'Web 服务器', '官方下载'],
    ['dismpp', 'Dism++', 'Windows 系统映像维护', 'settings-2', 'https://github.com/Chuyu-Team/Dism-Multi-language/releases', 'Dism 系统维护 初雨', '项目发布页'],
    ['geek', 'Geek Uninstaller', '卸载软件与整理残留文件', 'package-minus', 'https://geekuninstaller.com/download', 'Windows 卸载 清理', '官方下载'],
    ['sfc', '系统文件检查器', '核对和修复 Windows 系统文件', 'file-check-2', 'https://support.microsoft.com/zh-cn/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files', 'SFC 一致性 文件完整性', '使用文档'],
    ['msconfig', '系统配置', '查看 Windows 启动与服务配置', 'monitor-cog', 'https://support.microsoft.com/zh-cn/windows/experience/system-configuration-tools-in-windows', 'msconfig 系统工具', '使用文档'],
    ['windows-update', 'Windows 更新', '系统安全更新和补丁安装', 'windows', 'https://support.microsoft.com/zh-CN/Windows/Deployment/Updates-Lifecycle/install-windows-updates', '微软 补丁维护 Windows Update', '使用文档']
  ]]
];

// 按分类维护条目。收藏使用唯一 id 关联，修改名称或网址时请保留 id。
window.directory = {
  software: softwareGroups.map(([id, name, icon, rows]) => ({id, name, icon, count: rows.length})),
  featured: [
    ['security-fix','security-fix'], ['vmware','VMware'], ['wireshark','Wireshark'],
    ['docker-desktop','Docker'], ['hash','文件校验'], ['json','JSON 格式化']
  ],
  groups: [
    ['featured', '工作台', 'panels-top-left'],
    ['downloads', '下载中心', 'download'],
    ['news', '安全资讯', 'newspaper'],
    ['learn', '学习资源', 'graduation-cap'],
    ['samples', '练习文件', 'folder-open'],
    ['defense', '防护指南', 'shield-check'],
    ['standards', '标准规范', 'book-open'],
    ['tools', '实用工具', 'wrench'],
    ['saved', '我的收藏', 'star']
  ],
  // id、名称、简介、图标、网址、搜索关键词（可选）
  downloads: [
    ['security-fix', 'security-fix', '安全修复与回归验证 Skill', 'skill', null, 'Codex 下载 ZIP 项目 工单 JUnit XML 测试 Python 台账 报告 安装 安全修复 技能'],
    ...softwareGroups.flatMap(([group, label, , entries]) =>
      entries.map(([id, name, desc, mark, url, tags, source]) =>
        [id, name, desc, mark, url, tags + ' ' + label + ' 工具 软件 官网 ' + source, group, source]))
  ],
  news: [
    ['cncert', 'CNCERT', '国家互联网应急中心周报', 'shield', 'https://www.cert.org.cn/portal/tsbg/aqbg/zb/A001002002001index_1.htm', '安全报告 中国 应急响应 安全周报'],
    ['secrss', '安全内参', '网络安全产业与政策动态', 'press', 'https://www.secrss.com/', '行业 新闻'],
    ['cac', '中国网信网', '网信政策、公告与权威解读', 'landmark', 'https://www.cac.gov.cn/'],
    ['msblog', '微软安全博客', '安全研究与产品动态（英文）', 'microsoft', 'https://www.microsoft.com/en-us/security/blog/', 'Microsoft'],
    ['cfblog', 'Cloudflare 博客', '云端防护与安全技术文章', 'cloudflare', 'https://blog.cloudflare.com/zh-cn/tag/security/'],
    ['gblog', 'Google 安全博客', '隐私与安全动态（英文）', 'google', 'https://blog.google/innovation-and-ai/technology/safety-security/', '谷歌'],
    ['certmain', '国家互联网应急中心', '预警通报与应急服务', 'tower', 'https://www.cert.org.cn/', 'CNCERT'],
    ['dockernews', 'Docker 安全公告', '容器安全更新（英文）', 'docker', 'https://docs.docker.com/security/security-announcements/']
  ],
  samples: [
    ['web-data', '网页加载记录', '逐行核对网页、样式和图片的响应', 'file-spreadsheet', 'downloads/samples/web-load.csv', 'CSV HTTP status CSS 样式 请求 路径'],
    ['rollout-data', '发布事件时间线', '把四条跨时区记录排成同一条时间线', 'file-code-2', 'downloads/samples/rollout.json', 'JSON UTC 发布 时区 事件 时间线'],
    ['role-data', '编辑部权限表', '对照岗位分工，调整多给和少给的权限', 'file-spreadsheet', 'downloads/samples/roles.csv', 'CSV 访问控制 角色 授权 审核 发布'],
    ['inventory-data', '项目依赖清单', '比较申请版本和实际采用的版本', 'file-code-2', 'downloads/samples/inventory.json', 'JSON 依赖 核对 软件包 版本记录 直接 间接'],
    ['events-data', '备份事件记录', '按时间和编号整理任务进度', 'file-spreadsheet', 'downloads/samples/events.csv', 'CSV 事件日志 时区'],
    ['test-data', 'JUnit 测试报告', '核对 4 条用例的执行结果', 'file-code-2', 'downloads/samples/results.xml', 'XML security-fix 回归'],
    ['log-data', '日志脱敏示例', '练习整理一条求助信息', 'file-text', 'downloads/samples/report.txt', '隐私 日志'],
    ['note-1', '会议笔记 · 第一版', '昨天的笔记，会议室 B12', 'file-text', 'downloads/samples/notes-v1.txt', '旧版 v1 笔记 备份'],
    ['note-2', '会议笔记 · 第二版', '今天的笔记，会议室 C08', 'file-text', 'downloads/samples/notes-v2.txt', '新版 v2 笔记 还原'],
    ['digest-data', '笔记校验清单', '比对两份笔记的 SHA-256', 'file-check-2', 'downloads/samples/SHA256SUMS.txt', '摘要 哈希'],
    ['zip-demo', '解压示例', '压缩包里只有第一版笔记', 'file-archive', 'downloads/samples/note-example.zip', 'ZIP 7-Zip 7zip 压缩']
  ],
  learn: [
    ['mslearn', 'Microsoft Learn', '网络安全基础入门课程', 'microsoft', 'https://learn.microsoft.com/zh-cn/training/paths/describe-basic-concepts-of-cybersecurity/', '微软 零基础'],
    ['cloudflare', 'Cloudflare', '网络安全与云防护学习中心', 'cloudflare', 'https://www.cloudflare.com/zh-cn/learning/security/what-is-cyber-security/', '网络基础'],
    ['mdn', 'MDN Web 安全', '浏览器与网站安全开发文档', 'mdn', 'https://developer.mozilla.org/zh-CN/docs/Web/Security', '前端 Mozilla'],
    ['ibm', 'IBM Think', '网络安全术语与防御策略', 'ibm', 'https://www.ibm.com/cn-zh/think/topics/cybersecurity'],
    ['cyberedu', '网安知识科普', '中国网信网安全教育专题', 'book', 'https://www.cac.gov.cn/gzzt/ztzl/zt/wa/kepu/A092001090506index_1.htm', '新手'],
    ['aws', 'AWS 云安全入门', '了解云服务与安全技术', 'aws', 'https://aws.amazon.com/cn/what-is/cybersecurity/', '亚马逊'],
    ['anti-fraud', '反诈小课堂', '识别可疑消息和假客服', 'message', 'https://support.apple.com/zh-cn/102568', 'Apple 诈骗 防骗 钓鱼'],
    ['identity', '身份保护', '如何防范个人身份被盗用', 'user', 'https://www.cybersecurity.hk/sc/learning-identity-theft.php', '隐私 个人信息']
  ],
  defense: [
    ['owasp-controls', 'OWASP 安全开发指南', '开发时如何设计访问控制、输入校验和安全配置（英文）', 'shield-check', 'https://top10proactive.owasp.org/', 'Web 应用防护 安全开发 Proactive Controls 访问控制 输入校验'],
    ['github', 'GitHub 安全', '账号保护与双重身份验证', 'github', 'https://docs.github.com/zh/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication', '2FA 账户'],
    ['google', 'Google 安全中心', '账号安全与个人隐私保护', 'google', 'https://safety.google/intl/zh-CN/', '谷歌 账户'],
    ['apple', 'Apple 平台安全', '苹果设备与系统安全指南', 'apple', 'https://support.apple.com/zh-cn/guide/security/secfe0c7d4a5/web', 'iOS macOS iPhone'],
    ['firefox', 'Firefox 隐私', '浏览器隐私与安全设置', 'firefox', 'https://support.mozilla.org/zh-CN/kb/firefox-privacy-and-security-features', '火狐 Mozilla'],
    ['k8s', 'Kubernetes', '集群安全配置检查清单', 'kubernetes', 'https://kubernetes.io/zh-cn/docs/concepts/security/security-checklist/', '容器 K8s 云原生'],
    ['docker', 'Docker', '容器引擎安全指南（英文）', 'docker', 'https://docs.docker.com/engine/security/', '云原生'],
    ['windows', 'Windows 安全', '设备、系统与数据保护', 'windows', 'https://learn.microsoft.com/zh-cn/windows/security/', '微软 Microsoft'],
    ['web', '网站安全实践', 'MDN 网站防护配置指南', 'globe', 'https://developer.mozilla.org/zh-CN/docs/Web/Security/Practical_implementation_guides', 'Web 开发 HTTP']
  ],
  standards: [
    ['tc260', '网安标委', '网络安全国家标准与指南', 'badge', 'https://www.tc260.org.cn/', 'TC260 信安标委 全国网络安全标准化技术委员会'],
    ['samr', '国家标准全文公开', '检索和阅读国家标准', 'library', 'https://openstd.samr.gov.cn/', 'GB 国标'],
    ['csl', '网络安全法', '中华人民共和国网络安全法', 'scale', 'https://www.cac.gov.cn/2025-12/29/c_1768735112911946.htm', '法律 合规'],
    ['pipl', '个人信息保护法', '个人信息处理与保护规则', 'lock', 'https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm', '隐私 法律 合规'],
    ['nist', 'NIST CSF', '网络安全风险管理框架', 'nist', 'https://www.nist.gov/cyberframework', '英文'],
    ['iso', 'ISO/IEC 27001', '信息安全管理体系标准简介', 'iso', 'https://www.iso.org/standard/27001', '英文 合规'],
    ['cis', 'CIS Controls', '关键安全控制措施（英文）', 'list', 'https://www.cisecurity.org/controls'],
    ['policies', '网安政策文件', '国家互联网应急中心政策汇编', 'files', 'https://www.cert.org.cn/portal/zcbz/zcwj/A001004003index_1.htm', '法规 合规']
  ],
  tools: [
    ['hash', '文件校验', '计算和比对文件的 SHA-256', 'hash', null, '哈希 摘要 sha256'],
    ['json', 'JSON 格式化', '校验、排版和压缩 JSON', 'braces'],
    ['time', '时间戳转换', 'Unix 时间与本地日期互转', 'time', null, 'timestamp 秒 毫秒'],
    ['count', '文本统计', '统计字数、行数和字节数', 'text', null, '字符 UTF-8']
  ]
};
