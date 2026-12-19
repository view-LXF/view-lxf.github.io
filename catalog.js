// 按分类维护条目。收藏使用唯一 id 关联，修改名称或网址时请保留 id。
window.directory = {
  featured: [
    'security-fix', 'secrss', 'cloudflare', 'github',
    'mslearn', 'mdn', 'tc260', 'google',
    'k8s', 'firefox', 'cncert', 'apple'
  ],
  groups: [
    ['featured', '常用推荐', 'layout-grid'],
    ['news', '安全资讯', 'newspaper'],
    ['learn', '学习资源', 'graduation-cap'],
    ['defense', '防护指南', 'shield-check'],
    ['standards', '标准规范', 'book-open'],
    ['tools', '实用工具', 'wrench'],
    ['downloads', '下载中心', 'download'],
    ['saved', '我的收藏', 'star']
  ],
  // id、名称、简介、图标、网址、搜索关键词（可选）
  downloads: [
    ['security-fix', 'security-fix', '安全修复与回归验证 Skill', 'skill', null, 'Codex 下载 ZIP 项目 工单 JUnit XML 测试 Python 台账 报告 安装 安全修复 技能'],
    ['wireshark', 'Wireshark', '网络诊断与离线流量分析', 'wireshark', 'https://www.wireshark.org/', '协议 网络分析 软件官网'],
    ['sevenzip', '7-Zip', '文件压缩、解压与校验', '7zip', 'https://www.7-zip.org/', '7zip 压缩包 软件官网'],
    ['firefox-app', 'Firefox 浏览器', '浏览器下载与隐私保护', 'firefox', 'https://www.firefox.com/zh-CN/', '火狐 Mozilla 软件官网'],
    ['everything', 'Everything', '本机文件和日志快速定位', 'everything', 'https://www.voidtools.com/zh-cn/', '搜索 软件官网'],
    ['defender', '微软 Defender', '系统防病毒与设备保护', 'defender', 'https://www.microsoft.com/zh-cn/windows/comprehensive-security', 'Microsoft Windows 安全中心 杀毒 防护'],
    ['firewall', 'Windows 防火墙', '系统防火墙与访问规则', 'firewall', 'https://learn.microsoft.com/zh-cn/windows/security/operating-system-security/network-security/windows-firewall/', '微软 网络防护'],
    ['bitlocker', 'BitLocker', 'Windows 驱动器加密指南', 'disk', 'https://learn.microsoft.com/zh-cn/windows/security/operating-system-security/data-protection/bitlocker/', '微软 磁盘 文件保护'],
    ['eventviewer', '事件查看器', 'Windows 事件日志入门', 'events', 'https://learn.microsoft.com/zh-cn/shows/inside/event-viewer', '微软 Event Viewer Windows 日志']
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
