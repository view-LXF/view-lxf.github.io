// 课程顺序同时决定目录、上一篇与下一篇。id 用于链接和本地学习记录。
(() => {
  'use strict';
  const refs = {
    fraud: ['Apple · 识别诈骗信息', 'https://support.apple.com/zh-cn/102568'],
    files: ['Microsoft · 文件扩展名', 'https://support.microsoft.com/zh-cn/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows'],
    hash: ['Microsoft · 文件哈希值', 'https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.utility/get-filehash'],
    history: ['Microsoft · 用文件历史记录还原', 'https://support.microsoft.com/zh-cn/windows/experience/backup-recovery/backup-and-restore-with-file-history'],
    upload: ['Microsoft · 文件上传与存储', 'https://learn.microsoft.com/zh-cn/aspnet/core/mvc/models/file-uploads'],
    restore: ['Duplicati · 还原文件（英文）', 'https://docs.duplicati.com/getting-started/restoring-files'],
    redaction: ['Microsoft · 敏感数据编辑', 'https://learn.microsoft.com/zh-cn/dotnet/core/extensions/data-redaction'],
    authenticator: ['Microsoft · 下载身份验证器', 'https://support.microsoft.com/zh-cn/authenticator/download-microsoft-authenticator'],
    twoFactor: ['GitHub · 配置双重身份验证', 'https://docs.github.com/zh/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication']
  };

  // These examples only use the documentation addresses from RFC 5737.
  const httpRef=['MDN · HTTP 响应状态码', 'https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Reference/Status'];
  const timeRef=['RFC 3339 · 日期与时区偏移（英文）', 'https://datatracker.ietf.org/doc/html/rfc3339'];
  const roleRef=['OWASP · 访问控制原则（英文）', 'https://top10proactive.owasp.org/the-top-10/c1-accesscontrol/'];

  const basics = [
    {
      id: 'first-page', title: '从网址到网页', mark: 'globe', tags: 'URL DNS HTTP 浏览器 网络基础 域名',
      desc: '看懂域名、地址与网页请求',
      intro: '在地址栏按下回车，到一张网页出现在眼前，浏览器做了哪些事？用一个虚构的图书馆网址，跟着这次访问走一遍。',
      sample: ['示例网址', 'https://library.example.org/books/42?lang=zh'],
      steps: [
        ['先读网址', '开头的 https 是通信协议。两条斜线之后、下一个斜线之前的 library.example.org 是主机名。/books/42 是路径，问号后面的 lang=zh 是附加参数，在这个例子里表示中文。'],
        ['找到网站的位置', '浏览器需要知道该连到哪里。通常它会先看看手头有没有可用的记录，需要时再通过域名系统（DNS）查询主机名对应的网络地址。一本书的路径和语言选项不参与这一步。'],
        ['收到内容，绘制页面', '建立安全连接后，浏览器通过 HTTP 请求图书页面。服务器返回状态码和内容。浏览器读到 HTML 中的样式和封面图时，还可能分别请求它们，所以能读到书名时，封面可能仍在加载。']
      ],
      check: '把示例中的 42 改成 43，主机名保持不变，指向的书页变了。只在纸上做这道题，无需访问示例网址。',
      quiz: ['在这个示例里，DNS 要查询哪一部分？', ['https', 'library.example.org', '/books/42?lang=zh'], 1, 'DNS 按主机名查询地址。协议决定怎样通信，路径和参数交给网站处理。'],
      refs: [
        ['MDN · 万维网如何工作', 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works'],
        ['MDN · HTTP 概述', 'https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/Overview']
      ]
    },
    {
      id: 'local-network', title: 'IP、子网和默认网关', mark: 'globe', tags: 'IPv4 TCP/IP CIDR 路由 掩码 网关 网络基础',
      desc: '拿一张网络配置单，判断数据的第一站',
      intro: '图书室的电脑要把文件发给打印机，也要访问另一个网段的资料库。两次都要先交给网关吗？用这张虚构配置单就能判断，无需修改设备。',
      sample: ['图书室的网络配置', '电脑  192.0.2.18/24     网关  192.0.2.1\n打印机  192.0.2.51       资料库  198.51.100.7'],
      steps: [
        ['读懂斜线后的数字', 'IPv4 地址有 32 位。这里的 /24 表示前 24 位是网络前缀，对应掩码 255.255.255.0。每段占 8 位，所以这个例子正好比较前三段。'],
        ['看哪些地址在本地', '电脑所在的网段是 192.0.2.0/24。打印机和电脑的前三段相同，在这个简化网络中，电脑直接向打印机交付数据。'],
        ['找出下一跳', '资料库的地址不属于本地网段。假设只有一条直连路由和一条默认路由，电脑会先把数据交给 192.0.2.1。资料库仍是最终目的地。']
      ],
      check: '把打印机换成 192.0.2.80，判断仍相同。换成 /25 时，网络前缀还要再看一位，不能照搬前三段的口诀。',
      quiz: ['电脑是 192.0.2.18/24。哪台设备与它在同一子网？', ['198.51.100.18', '192.0.2.96', '203.0.113.18'], 1, '比较前 24 位，只有 192.0.2.96 匹配。最后一段碰巧相同不表示在同一网段。'],
      refs: [['Microsoft · TCP/IP 寻址与子网', 'https://learn.microsoft.com/zh-cn/troubleshoot/windows-client/networking/tcpip-addressing-and-subnetting'], ['RFC 5737 · 文档示例地址（英文）', 'https://datatracker.ietf.org/doc/html/rfc5737']]
    },
    {
      id: 'dns-cache', title: 'DNS 答案为什么还没变', mark: 'clock-3', tags: '域名解析 缓存 TTL DNS A 记录',
      desc: '从收到记录的时间算出缓存何时到期',
      intro: '图书馆在 09:02 更换了主页地址。两分钟后，有人看到新页面，有人仍看到旧页面。先看各自的 DNS 缓存计时。',
      sample: ['同一天，同一时区', '09:00  缓存 A 收到旧地址，TTL 为 300 秒\n09:02  权威记录更新\n09:03  缓存 B 首次查询，得到新地址'],
      steps: [
        ['认出地址记录', 'DNS 把域名和不同类型的数据关联起来。A 记录提供 IPv4 地址。这里假设域名只有一条 A 记录，两个缓存各自从权威服务器取得答案。'],
        ['把秒数加到接收时间', 'TTL 是这份记录可以缓存的时间。300 秒等于 5 分钟，缓存 A 从 09:00 收到旧记录开始计时，正常到期点是 09:05。'],
        ['解释两个结果', '假设缓存没有提前刷新，也不提供过期答案。09:04 时，A 仍可返回旧地址，B 已经拿到新地址。09:05 后 A 再有请求时就需要重新取值。']
      ],
      check: '09:04 时，缓存 A 还有 60 秒。这个算式只描述题里的 DNS 缓存，网页内容还可能受浏览器或内容分发网络的缓存影响。',
      quiz: ['一条记录在 10:08:30 被缓存，剩余 TTL 为 90 秒。何时正常到期？', ['10:09:00', '10:09:30', '10:10:00'], 2, '90 秒是 1 分 30 秒。先加一分钟到 10:09:30，再加半分钟。'],
      refs: [['Cloudflare · DNS 记录', 'https://www.cloudflare.com/zh-cn/learning/dns/dns-records/'], ['RFC 1035 · DNS 记录格式（英文）', 'https://datatracker.ietf.org/doc/html/rfc1035#section-3.2.1']]
    },
    {
      id: 'http-status', title: '读懂 HTTP 状态码', mark: 'file-text', tags: 'HTTP 请求 响应 状态码 200 304 404 503 缓存',
      desc: '分清正常返回、复用缓存和加载失败',
      intro: '打开一次页面，浏览器可能分别请求正文、样式和图标。看这三行记录，找出哪一项需要跟进。',
      sample: ['一次加载的三个请求', 'GET  /guide/           200\nGET  /assets/site.css  304\nGET  /assets/logo.svg  404'],
      steps: [
        ['逐个资源看结果', '每行依次是方法、资源路径和状态码。GET 表示请求取得资源。第一行的 200 说明主页请求成功，其他资源要看各自那一行。'],
        ['读懂没有正文的响应', '浏览器已有 site.css，并发出了带条件的请求。304 告诉它可以复用已有的副本，所以响应里不用再发送整份样式。'],
        ['把现象写到具体文件', '本例的图标请求收到了 404，先对照页面引用和发布清单中的路径。若收到 503，表示服务暂时无法处理请求，应记录时间，再查看服务状态。']
      ],
      check: '能写出“正文成功，样式复用缓存，图标路径返回 404”。仅凭状态码还无法确认文件被删除或服务器发生了什么。',
      quiz: ['哪个结果表明浏览器在条件请求后可以继续使用已有副本？', ['304', '404', '503'], 0, '304 对应未修改。404 表示该请求没有找到资源，503 表示服务暂时不可用。'],
      refs: [httpRef, ['MDN · 304 与缓存', 'https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Reference/Status/304']]
    },
    {
      id: 'https', title: 'HTTPS 能保证什么', mark: 'lock', tags: 'TLS 证书 安全连接 隐私',
      desc: '分清连接保护与网站可信度',
      intro: '你要在学校网站提交报名表。页面显示连接安全，还需要看什么？先把“传输给谁”和“路上是否受保护”分开判断。',
      sample: ['报名表地址示例', 'https://events.example.org/register'],
      steps: [
        ['对照独立来源', '从自己保存的学校官网书签进入活动页，核对报名地址的主机名。页面顶部的学校名称、徽标和主题色只能说明页面长什么样。'],
        ['理解连接状态', '正常通过证书验证的 HTTPS 为浏览器到所访问主机之间的数据提供传输保护。它不能保证组织承诺一定兑现，也不能决定网站会怎样保存你填的资料。'],
        ['遇到警告先停下', '如果浏览器提示连接不安全或证书异常，先关闭表单。检查设备的日期与时区，再通过学校原有联系方式确认入口和服务状态。不要忽略证书警告继续提交。']
      ],
      check: '报名之前，能分别说出主机名、连接是否正常，以及对方为什么需要这些资料。任何一项不清楚时都可以暂缓提交。',
      quiz: ['地址栏显示安全连接，可以据此确认什么？', ['本次连接使用了传输保护', '主办方核实过所有报名者', '报名资料会按时删除'], 0, '连接状态描述浏览器和网站之间的传输。主办方身份与资料去留要通过其他信息确认。'],
      refs: [
        ['Mozilla · 网站安全证书', 'https://support.mozilla.org/zh-CN/kb/secure-website-certificate'],
        ['Chrome · 检查连接安全性', 'https://support.google.com/chrome/answer/95617?co=GENIE.Platform%3DDesktop&hl=zh-Hans']
      ]
    },
    {
      id: 'same-origin', title: '两个网址是否同源', mark: 'globe-lock', tags: '同源策略 URL scheme host 端口 协议 浏览器 隔离',
      desc: '对照协议、主机名和端口，排除路径干扰',
      intro: '同一个学习站有首页、笔记和图片三个地址。浏览器怎样判断哪些页面属于同一个源？先把网址拆开。',
      sample: ['基准地址与待比较地址', 'https://class.example.org/lesson/1\nhttps://class.example.org:443/notes?q=1\nhttps://img.example.org/cover.png'],
      steps: [
        ['列出三个比较项', '对普通 HTTP 和 HTTPS 网址，浏览器用协议、主机名和有效端口共同确定源。第一行的三个值是 https、class.example.org、443。'],
        ['补上省略的端口', 'HTTPS 的默认端口是 443。第二行把它写了出来，路径和查询参数有变化，三个比较项仍与第一行一致。'],
        ['比较完整主机名', '第三行的主机名是 img.example.org。虽然也以 example.org 结尾，它和基准地址属于不同的源。来源会影响网页脚本可直接读取的内容。']
      ],
      check: '只改网址中的路径、查询参数或片段，源保持不变。不同源的图片可能照常显示，能显示与允许脚本读取内容是两件事。',
      quiz: ['与 https://class.example.org/ 同源的是哪一个？', ['http://class.example.org/', 'https://class.example.org:443/a', 'https://class.example.org:8443/'], 1, '第二个地址显式写出了 HTTPS 的默认端口。第一项协议不同，第三项端口不同。'],
      refs: [['MDN · 浏览器的同源策略', 'https://developer.mozilla.org/zh-CN/docs/Web/Security/Defenses/Same-origin_policy']]
    },
    {
      id: 'account', title: '给账号留一条恢复途径', mark: 'user', tags: 'MFA 密码 2FA 双因素 备用码 通行密钥',
      desc: '准备登录验证和备用方案',
      intro: '假设明天要换手机，旧手机无法开机。用一张纸列出你仍能使用的验证方式，只写方式名称，不写密码或验证码。',
      steps: [
        ['找出最重要的账号', '先想想哪个邮箱能接收其他服务的重置邮件。为它使用单独的长密码或服务支持的通行密钥，再从服务的安全设置确认可以使用哪些验证方式。'],
        ['让备用方案独立可用', '如果服务支持恢复代码，按官方说明保存在只有本人能取用的安全位置。备用方式若也只能在旧手机上取得，换机时会一同失效。'],
        ['换机时逐项确认', '保留原有可用的登录和验证方式，先按服务方说明添加新设备，并确认本人能完成正常登录，再考虑移除旧设备。没有备用方式时，先查阅官方恢复说明。']
      ],
      check: '你的清单应该能回答两个问题。主设备不在时还能用什么？去哪里找到服务商的官方帮助？清单上不应出现任何秘密值。',
      quiz: ['恢复码只存放在即将被清空的旧手机里。先做哪件事？', ['立即清空旧手机', '把恢复码发到群里留底', '先准备并确认独立可用的恢复方式'], 2, '换机要避免把唯一可用的认证方式一起删除。恢复码应像密码一样保密。'],
      refs: [refs.twoFactor, ['Google · 使用通行密钥', 'https://support.google.com/accounts/answer/13548313?hl=zh-Hans']]
    },
    {
      id: 'site-permissions', title: '管理浏览器网站权限', mark: 'app-window', tags: 'Chrome 摄像头 麦克风 通知 定位 隐私',
      desc: '按使用场景决定授权范围',
      intro: '线上课堂要听老师讲课，偶尔还要发言。你是否需要让网站一直使用摄像头、位置和麦克风？',
      steps: [
        ['先看使用场景', '仅收听通常无需向网站开放麦克风。发言时才需要麦克风，只有准备出镜才需要摄像头。与任务无关的位置和通知可以先拒绝。'],
        ['找到单个网站的授权', '在电脑端 Chrome 中打开你日常使用的网站，点地址栏左侧的网站信息图标，进入网站设置。只查看这个网站的权限，记下哪些是允许、询问或禁止。'],
        ['结束后收回长期授权', '如果浏览器提供“一次性允许”，临时使用可选它。使用结束后可把不再需要的长期权限改回询问或禁止，再按提示刷新。遇到受管理的选项请联系设备管理员。']
      ],
      check: '重新查看该网站的权限列表，能说明保留每项权限的具体用途。完成这一课无需真正开启摄像头或麦克风。',
      quiz: ['只想阅读一篇普通新闻，网站请求精确位置。怎么做合适？', ['永久共享位置', '先拒绝，再看阅读功能是否受影响', '给所有网站开启定位'], 1, '授权应与当前用途相符。普通阅读通常不需要精确位置，之后有需要再单独授权。'],
      refs: [
        ['Chrome · 更改网站权限', 'https://support.google.com/chrome/answer/114662?hl=zh-Hans'],
        ['Microsoft · 应用权限', 'https://support.microsoft.com/zh-cn/windows/apps/app-permissions']
      ]
    },
    {
      id: 'hash-check', title: '第一次做文件校验', mark: 'hash', tags: 'SHA256 SHA-256 摘要 后缀 扩展名 完整性',
      desc: '用一份笔记练习逐字比对摘要',
      intro: '下载 notes-v1.txt 和 notes-v2.txt 两份笔记，先不要编辑它们。它们记着不同的会议地点。如何确认选对了版本？',
      files: ['notes-v1.txt', 'notes-v2.txt'],
      sample: ['notes-v1.txt 的 SHA-256', 'bc66d1afdebb07bb10def492b05ed3d237fbef8a0140352b9c067468f2fdcb71'],
      steps: [
        ['看清文件名', '在 Windows 11 文件资源管理器中选「查看 → 显示 → 文件扩展名」。确认选中的是 notes-v1.txt。先看版本号，再核对扩展名。'],
        ['计算内容摘要', '点「打开文件校验」，工具会自动填入本课给出的完整摘要。选择第一版笔记。本站在浏览器里读取文件并计算 SHA-256，文件留在当前设备。'],
        ['判断结果的边界', '一致说明文件内容与给定摘要相符。真实下载时还要从可信发布渠道核对产品和版本。本站的示例清单仅用于练习，不能单独证明来源。']
      ],
      check: 'v1 的笔记能与上面的 64 位十六进制摘要匹配。换成第二版笔记，保留同一个对照值再比一次，应该显示不匹配。',
      quiz: ['将 v1 的笔记复制一份，只改副本的文件名。内容摘要会怎样？', ['保持相同', '随文件名改变', '变成空值'], 0, '这里计算的是文件内容。改名不改变内容，用编辑器重新保存则可能改变编码或换行。'],
      refs: [refs.hash, refs.files]
    },
    {
      id: 'updates', title: '读懂 Windows 安全状态', mark: 'windows', tags: 'Windows 11 Defender 微软 补丁 更新 安全中心',
      desc: '核对系统更新与防护提示',
      intro: '电脑提示“等待重启”，安全中心同时显示“无需执行操作”。两个页面关注的事项不同，可以分别核对。',
      steps: [
        ['查看系统更新', '以 Windows 11 为例，进入「设置 → Windows 更新」，看清当前是正在下载、正在安装、等待重启，还是已是最新状态。检查更新可能会触发下载，先考虑网络和工作安排。'],
        ['区分防护提供程序', '从开始菜单打开 Windows 安全中心，查看「病毒和威胁防护」里的提供程序和建议操作。使用其他安全软件时，显示内容可能不同。单位设备应遵循管理要求。'],
        ['安排重启并复查', '如需重启，先保存文档，接好电源，选择方便的时间。之后回到更新页和更新历史记录，核对结果。若有错误，记下日期、更新编号和错误代码。']
      ],
      check: '能独立描述两项状态，例如“系统更新等待重启，安全中心目前未提示操作”。一项正常不能替另一项下结论。',
      quiz: ['更新页面显示“需要重启”，接下来该怎样处理？', ['关闭防护软件', '直接认定更新已生效', '保存工作，安排重启后再复查'], 2, '有些更新需要重启才能完成。保存工作并在重启后核对结果，可以确认后续状态。'],
      refs: [
        ['Microsoft · 安装 Windows 更新', 'https://support.microsoft.com/zh-CN/Windows/Deployment/Updates-Lifecycle/install-windows-updates'],
        ['Microsoft · 病毒和威胁防护', 'https://support.microsoft.com/zh-cn/windows/security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app']
      ]
    },
    {
      id: 'backup-basics', title: '给重要文件做备份', mark: 'save-drive', tags: '备份 恢复 Windows 文件历史记录 版本',
      desc: '区分同步、备份和可恢复性',
      intro: '一份笔记被误改后，多个设备很快都显示了改错的内容。你想找回的是昨天的版本，先弄清楚手上有哪些副本。',
      files: ['notes-v1.txt', 'notes-v2.txt'],
      steps: [
        ['确定要保留什么', '写出重要文件夹、可接受的损失时长和所需的历史版本。例如每天写一页笔记，至少想保留最近一周每天的版本。确认同步服务是否另有版本历史和保留期限。'],
        ['选择另一处存储', 'Windows 文件历史记录可使用外接驱动器或网络位置。打开「控制面板 → 系统和安全 → 文件历史记录」，核对目标和实际包含的文件夹。练习时只用样本，暂时没有独立磁盘也能先学版本对比。'],
        ['试着找回一个文件', '从历史记录中选中旧版，使用“还原到”指定新的空目录，避免覆盖现有工作。如果还没启用过备份，用两份示例笔记模拟两个时间点，分别打开比较。']
      ],
      check: '你能指出最新版本在哪里、旧版本能保留多久，并把一个旧文件恢复出来。把两份文件放在同一块磁盘上只适合演练。',
      quiz: ['验证昨天的备份是否有用，哪项证据最直接？', ['同步图标亮着', '从昨天的副本还原并读到预期内容', '备份目录有文件'], 1, '还原和读取能验证特定版本的文件确实可取回。同步图标与文件数量提供的信息有限。'],
      refs: [refs.history, refs.restore]
    },
    {
      id: 'event-time', title: '读懂一条事件记录', mark: 'events', tags: '日志 时间线 时区 UTC CSV 事件查看器',
      desc: '按时间和任务编号还原经过',
      intro: '打开本课的 events.csv。五条记录里有一条警告，还有一条来自日历的消息。我们只关心备份任务 B17 最后有没有完成。',
      files: ['events.csv'],
      sample: ['摘自虚构日志 · UTC', '02:10:00   StudyBackup   WARN   B17   Destination unavailable\n02:10:30   Calendar      INFO   C24   Saved\n02:13:00   StudyBackup   INFO   B17   Copy completed'],
      steps: [
        ['认出关键列', '打开 events.csv 预览表格。列名依次是 UTC 时间、来源、级别、任务编号和消息。时间末尾的 Z 表示 UTC，把它换算为北京时间需要加 8 小时。'],
        ['只串联同一件事', '先挑出来源为 StudyBackup、编号为 B17 的四条记录。中间那条 C24 属于日历应用，按发生时间相近就归进备份任务会混淆事实。'],
        ['用后续记录解释警告', 'B17 在 02:10 报目标暂不可用，02:12 记录恢复可用，02:13 报复制完成。可以确认应用记录了完成，是否能还原文件还需要另一次验证。']
      ],
      check: '能写出简短结论“北京时间 10:10 出现警告，10:13 记录复制完成，恢复能力待验证”。保留日期和时区便于他人核对。',
      quiz: ['样本里的 02:13:00Z 换算成同日北京时间是几点？', ['10:13', '02:13', '18:13'], 0, '北京时间为 UTC+8。这里 02:13 加 8 小时得到 10:13，日期没有改变。'],
      refs: [
        ['Microsoft · 事件查看器入门', 'https://learn.microsoft.com/zh-cn/shows/inside/event-viewer'],
        ['Microsoft · 查看事件记录', 'https://learn.microsoft.com/zh-cn/windows/win32/cossdk/finding-the-source-of-an-error']
      ]
    }
  ];
  const install = [
    {
      id:'setup-terminal', app:'terminal', title:'安装 Windows 终端', mark:'terminal', tags:'Windows Terminal 终端 命令提示符 CMD PowerShell 标签页',
      faq:[
        ['点加号总是打开 PowerShell，怎样切到命令提示符？', '点加号右侧的箭头，选择“命令提示符”。若希望以后每次都打开它，在终端的“设置 → 启动”里修改默认配置文件，保存后开一个新标签页验证。', 0],
        ['电脑打不开 Microsoft Store，怎么办？', '个人设备可从微软安装说明进入 Windows Terminal 官方发布页，选择稳定版。通过该渠道安装需要自己留意新版。学校或单位设备受限制时，请联系管理员。', 0]
      ],
      desc:'分清终端窗口和里面运行的命令行程序',
      intro:'先准备一个能清楚区分标签页的窗口。后续课程里检查 Git 和 Python 版本，只需用普通用户权限打开终端。',
      steps:[
        ['先检查开始菜单', '在 Windows 11 开始菜单搜索“终端”或 Windows Terminal。能正常打开就直接进入第三步。Windows PowerShell 和命令提示符是可在终端里运行的程序。'],
        ['按官方说明安装', '打开 Microsoft 的安装说明，点“安装 Windows 终端”，在 Microsoft Store 确认发布者是 Microsoft Corporation，选择正式版。受管理设备请使用单位允许的安装渠道。'],
        ['比较两个标签页', '打开终端，点加号旁的向下箭头，分别选择 Windows PowerShell 和命令提示符。观察标签名与提示符的差异。若只想再开一个默认标签页，点加号即可。']
      ],
      check:'你能切换标签页并指出当前使用的命令行程序。若系统没有提供某个配置文件，先查看终端设置里已有的配置列表。',
      quiz:['同一个终端窗口可以同时打开哪两项？',['只能打开两个完全相同的标签页','必须先关闭 PowerShell 才能打开命令提示符','一个 PowerShell 标签页和一个命令提示符标签页'],2,'终端负责窗口和标签页。每个标签页可以运行不同的命令行程序。'],
      refs:[['Microsoft · Windows 终端安装', 'https://learn.microsoft.com/zh-cn/windows/terminal/install'],['Microsoft · Windows 终端概述', 'https://learn.microsoft.com/zh-cn/windows/terminal/']]
    },
    {
      id:'setup-code', app:'vscode', title:'安装 VS Code 并设置工作区信任', mark:'file-code-2', tags:'Visual Studio Code 编辑器 工作区 安全 Restricted Mode 受限模式',
      faq:[
        ['编辑器能打开，终端却找不到 code，怎么办？', '先退出安装前打开的终端，再开新窗口试一次 code --version。仍找不到时，对照安装说明核实安装方式和 PATH 选项。只读文件也可以直接从开始菜单打开 VS Code。', 1],
        ['打开陌生文件夹时没有信任提示，正常吗？', '打开命令面板，搜索 Manage Workspace Trust，查看当前文件夹以及已信任的上级目录。上级目录的信任可能覆盖子目录。不确定项目来源时，先暂停运行任务。', 2]
      ],
      desc:'从用户级安装到用受限模式阅读陌生项目',
      intro:'你只想看一下项目里的说明和日志。先装好编辑器，再用自己创建的空文件夹认识工作区信任提示。',
      steps:[
        ['选择安装范围', '在 Windows 的“设置 → 系统 → 系统信息”查看处理器架构。到 VS Code 下载页选择对应的 Windows User Installer。个人账户通常用这个版本即可。'],
        ['创建一份练习笔记', '按向导完成安装。新建一个名叫 reading-demo 的空文件夹，在 VS Code 里选择“文件 → 打开文件夹”。创建 notes.txt，写下一句检查记录，再保存。'],
        ['读懂信任提示', '对来源待确认的文件夹，若弹出询问，选择不信任。查看顶部横幅或状态栏的受限模式标记。按 Ctrl+Shift+P 搜索 Workspaces: Manage Workspace Trust，确认是否继承了上级目录的信任。']
      ],
      check:'能重新打开笔记，并找到工作区信任状态。受限模式会限制任务、调试等功能，仍要单独判断文件和扩展的来源。',
      quiz:['只需阅读来源待确认的项目说明时，哪种做法更合适？',['保留受限模式，先把内容和来源看清楚','信任包含所有下载的上级文件夹','先运行项目任务再读说明'],0,'信任范围可能包含子目录。仅阅读时不必授予额外权限，受限模式也不能代替来源核实。'],
      refs:[['VS Code · 官方下载（英文）','https://code.visualstudio.com/download'],['Windows 安装说明（英文）','https://code.visualstudio.com/docs/setup/windows'],['工作区信任（英文）','https://code.visualstudio.com/docs/editing/workspaces/workspace-trust']]
    },
    {
      id:'setup-git', app:'git', title:'安装 Git for Windows', mark:'git', tags:'Git GitHub Git Bash 版本控制 安装包 PATH 环境变量',
      faq:[
        ['下载页有 x64、ARM64 和 Portable，怎么选？', '先看“设置 → 系统 → 系统信息”中的处理器架构。本课按常规安装程序讲解，选与处理器匹配的 Setup。Portable 是另一种分发方式，操作步骤会不同。', 0],
        ['为什么只有 Git Bash 能显示 Git 版本号？', '先完全关掉终端应用再打开，在两个窗口分别运行 git --version。只有 Git Bash 成功时，记录两边的结果，检查安装时是否允许其他命令行环境使用 Git。', 1]
      ],
      desc:'选择正确的安装包，确认终端能找到 Git',
      intro:'只验证本机能不能使用 Git。整个检查过程不需要登录 GitHub，也不会创建仓库或上传文件。',
      sample:['版本检查','git --version'],
      steps:[
        ['确认电脑架构', '在 Windows“设置 → 系统 → 系统信息”中查看“系统类型”。到 Git 官网选择相应的 x64 或 ARM64 Setup 安装包，避免混用架构。'],
        ['完成安装', '运行来自官网的安装程序，阅读安装选项。若计划在普通终端使用 Git，选择允许命令行使用 Git 的选项。对不熟悉的其他设置可先保留推荐值。'],
        ['换一个新窗口检查', '关闭安装前就已打开的终端，重新打开普通终端，输入上方命令。看到 git version 和版本号即可。若找不到命令，先在开始菜单打开 Git Bash，用同一条命令比较结果。']
      ],
      check:'如果 Git Bash 能显示版本而普通终端找不到，先确认终端已重新打开，再检查安装时的命令行可用范围。无需为了这个问题先注册账号。',
      quiz:['执行 git --version 并看到了版本号，能确认什么？',['本机文件已经自动备份','当前终端能找到并启动 Git','GitHub 已授予仓库权限'],1,'版本检查只验证本机程序。备份、远程仓库和账号权限是独立事项。'],
      refs:[['Git · Windows 官方安装包','https://git-scm.com/install/windows'],['Pro Git · 安装 Git','https://git-scm.com/book/zh/v2/%E8%B5%B7%E6%AD%A5-%E5%AE%89%E8%A3%85-Git']]
    },
    {
      id:'setup-python',app:'python',title:'安装并核对 Python 版本',mark:'python',tags:'Python 3 Windows 安装管理器 解释器 环境 py 版本',
      faq:[
        ['py list 报错，是否需要卸载已有 Python？', '先保留原环境。旧版启动器也可能使用 py 这个名字。确认装有新版管理器后，改用 pymanager list 查看运行时。若两条命令都找不到，先在已安装的应用中确认安装方式。', 1],
        ['安装过管理器，为什么还看不到 Python 版本？', '管理器和解释器分别安装。先查看 pymanager list。若没有运行时，确认项目要求后再选版本。若列表已有版本，终端显示仍不符，按官方说明检查应用执行别名。', 1]
      ],
      desc:'区分安装管理器、已装版本与实际解释器',
      intro:'准备在 Windows 上读一份本地测试报告。先确认电脑已经装了可用的 Python 3，以及它的实际版本。',
      sample:['使用新版安装管理器时，先查看列表，有可用版本再检查解释器','pymanager list\npython --version'],
      steps:[
        ['先检查已有环境', '在 Windows 的“设置 → 应用 → 已安装的应用”查看 Python 相关条目。已有符合要求的环境可以沿用。装有新版安装管理器时，先运行 pymanager list 查看运行时。没有运行时时，直接启动 python 可能会触发安装。'],
        ['按需安装', '若电脑没有合适的 Python，在官网下载 Python install manager 并安装。重新打开终端运行 pymanager list。确认尚无可用版本且需要默认版本时，再运行 pymanager install default。旧启动器可能占用 py，这里用管理器全名以免混淆。'],
        ['核对实际调用结果', '确认运行时已安装后，在目标终端执行 python --version，记录主版本和次版本，与项目要求比较。如果命令找不到或显示意外版本，先查官方文档中的应用执行别名与已有安装冲突。']
      ],
      check:'能说明管理器用于管理版本，解释器负责运行程序。核对版本时只需版本命令，无须执行来源未知的脚本。',
      quiz:['有多个 Python 版本时，想确认当前终端的 python 命令会启动哪个版本，应该看什么？',['编辑器的版本号','安装包的文件名','python --version 的结果'],2,'当前终端的命令解析和环境决定实际启动的程序。安装包文件名仅说明下载了什么。'],
      refs:[['Python · Windows 下载','https://www.python.org/downloads/windows/'],['Python · 在 Windows 上使用','https://docs.python.org/zh-cn/3/using/windows.html']]
    },
    {
      id: 'setup-7zip', app: 'sevenzip', title: '安装 7-Zip', mark: '7zip', tags: 'Windows 解压 ZIP 7zip 压缩包',
      faq:[
        ['电脑显示 64 位，能直接选 x64 吗？', '还要看“系统类型”里写的处理器。x64 和 ARM64 都可以是 64 位。把处理器类型与下载页的完整架构名称对照，再选 Windows 安装程序。', 1],
        ['下载的 note-example.zip 可以用来安装吗？', '这是课程里的练习压缩包，里面只有一份笔记。先从官方下载页安装 7-Zip，之后打开练习包并提取 notes-v1.txt，检查内容。', 0]
      ],
      desc: '选对系统架构，解压示例笔记',
      intro: '以 Windows 11 为例。准备一个新的空文件夹，下载本课的 note-example.zip。安装完成后，用它确认文件能否正常解压。',
      files: ['note-example.zip'],
      steps: [
        ['先认清系统类型', '按 Win + I 打开设置，选「系统 → 系统信息」或「关于」，查看“系统类型”中的处理器架构。常见的基于 x64 的处理器选 x64，基于 ARM 的 64 位设备选 ARM64。'],
        ['从官网下载并安装', '点本课的官网下载入口，在稳定版列表中找到匹配架构的 Windows 安装程序。核对下载来源后打开，使用默认目录，点 Install，完成后点 Close。若电脑受统一管理，请走单位软件中心。'],
        ['第一次解压', '从开始菜单打开 7-Zip File Manager，定位到下载目录，选中 note-example.zip，点「提取」或 Extract。将目标指向准备好的空文件夹，确认后打开其中的 notes-v1.txt。']
      ],
      check: '文件夹中应有一份笔记。打开后能读到 B12 和 blue folder。若右键菜单没显示 7-Zip，可直接用开始菜单里的文件管理器完成。',
      quiz: ['系统注明“基于 ARM 的处理器，64 位操作系统”，应选哪项？', ['x86', 'x64', 'ARM64'], 2, '64 位描述了位数，还需匹配处理器架构。此处明确写了 ARM。'],
      refs: [
        ['7-Zip 官方下载', 'https://www.7-zip.org/download.html'],
        ['Microsoft · 查看系统类型', 'https://support.microsoft.com/zh-cn/windows/experience/find-information-about-your-windows-device']
      ]
    },
    {
      id: 'setup-firefox', app: 'firefox-app', title: '安装 Firefox', mark: 'firefox', tags: 'Windows Mozilla 火狐 浏览器 更新',
      faq:[
        ['网络不稳定，安装程序反复下载失败怎么办？', '在 Mozilla 的 Windows 安装指南里找“离线完整安装程序”，按系统和语言选择，下载完成后再打开。保留失败提示，避免重复使用来源不明的安装包。', 1],
        ['关于页面提示更新，怎样确认已经生效？', '保存正在编辑的内容，按提示重新启动 Firefox，再打开“帮助 → 关于 Firefox”查看版本。若是商店安装的版本，按该渠道的更新说明检查。', 2]
      ],
      desc: '从官网安装，核对版本与更新',
      intro: '在 Windows 上装好 Firefox，并学会找到版本号。练习不要求登录账号或迁移其他浏览器中的数据。',
      steps: [
        ['检查是否已经安装', '在开始菜单中搜索 Firefox。若已安装，直接进入第三步查看更新。没有安装时，使用本课的 Firefox 官网链接，按提示下载 Windows 版本。'],
        ['运行安装程序', '在浏览器的下载列表中找到刚完成的安装文件，确认来自 Mozilla 的官方入口。打开并按向导完成安装，等待 Firefox 启动。不打算迁移书签或密码时，可跳过导入。'],
        ['从浏览器里看版本', '打开右上角菜单，选择「帮助 → 关于 Firefox」。记下版本号，等待更新检查完成。如出现重启提示，先保存未提交的内容，按提示重启后再核对。']
      ],
      check: '从开始菜单再次打开 Firefox，能找到版本号和更新状态。若安装程序无法联网，先检查网络，再参考 Mozilla 的完整安装程序说明。',
      quiz: ['电脑上已有 Firefox，想确认有没有待完成的更新，先去哪里？', ['帮助里的“关于 Firefox”', '下载各种旧版本', '清空全部浏览数据'], 0, '“关于 Firefox”会显示版本并检查更新。如果由单位统一管理，更新方式可能由管理员指定。'],
      refs: [
        ['Firefox 官网', 'https://www.firefox.com/zh-CN/'],
        ['Mozilla · Windows 安装指南', 'https://support.mozilla.org/zh-CN/kb/how-install-firefox-windows'],
        ['Mozilla · 更新 Firefox', 'https://support.mozilla.org/zh-CN/kb/update-firefox-latest-version']
      ]
    },
    {
      id: 'setup-chrome', app: 'chrome', title: '安装 Chrome', mark: 'chrome', tags: 'Windows Google 谷歌浏览器 更新',
      faq:[
        ['安装程序下载不了 Chrome 的组件，怎么办？', '打开 Google 的安装说明，查看 Windows 的“离线安装 Chrome”部分。按说明在联网设备取得适用于其他电脑的安装程序，再转移到目标电脑。', 1],
        ['点了更新，为什么还提示重新启动？', '更新下载后可能还在等浏览器重启。先保存未提交的内容，使用“关于 Google Chrome”里的重启按钮，重新打开后再看更新状态。', 2]
      ],
      desc: '完成首次启动，按需设置同步',
      intro: '学习如何安装 Windows 版 Chrome、识别可选的账号步骤，以及确认更新已经完成。',
      steps: [
        ['使用产品官网', '先检查开始菜单。如果没有 Google Chrome，打开官网，选择下载 Chrome。核对操作系统要求，再从下载列表中打开刚下载的安装程序。'],
        ['完成安装与首次启动', '按系统提示完成安装。打开后，可以先跳过登录和数据导入。使用共用电脑时，避免把个人浏览记录和密码同步到这台设备。'],
        ['检查版本与重启提示', '打开右上角三点菜单，依次选「帮助 → 关于 Google Chrome」。等待检查结束。若看到“重新启动”，先保存正在编辑的内容，再重启浏览器。']
      ],
      check: '重新打开“关于 Google Chrome”能看到版本和更新状态。下载失败时，核对网络、系统支持情况及磁盘空间，再按官方安装帮助排查。',
      quiz: ['安装完成后想先浏览公开网页，通常需要做什么？', ['导入所有密码', '打开浏览器即可，按需选择登录', '开启所有数据同步'], 1, '一般浏览无需开启同步。登录和导入数据会影响此设备保存哪些个人信息。'],
      refs: [
        ['Chrome 官网', 'https://www.google.cn/chrome/'],
        ['Google · 下载及安装 Chrome', 'https://support.google.com/chrome/answer/95346?hl=zh-hans'],
        ['Google · 更新 Chrome', 'https://support.google.com/chrome/answer/95414?hl=zh-Hans']
      ]
    },
    {
      id: 'setup-edge', app: 'edge', title: '检查与安装 Edge', mark: 'edge', tags: 'Windows Microsoft 微软浏览器 更新 安装失败',
      faq:[
        ['页面显示“下载并安装”和“重启”有什么差别？', '前者还需下载更新，使用计费网络时先确认流量。后者通常表示更新已下载，保存当前工作并重启浏览器后再核对版本。', 1],
        ['更新失败，向管理员求助时该记录哪些信息？', '记下系统版本、Edge 版本、发生时间、错误代码以及失败发生在下载还是安装阶段。先核对网络和磁盘空间，发截图前遮去个人资料。', 2]
      ],
      desc: '先查预装版本，再决定是否安装',
      intro: '很多 Windows 设备已经有 Microsoft Edge。先检查现有应用，能正常启动时可以直接确认其更新状态。',
      steps: [
        ['从开始菜单查找', '搜索 Microsoft Edge，确认打开的是浏览器。若能看到新标签页，跳至第三步。若没有找到，再打开下方 Microsoft 官方下载页。'],
        ['需要时再安装', '在官网选择与你的 Windows 设备匹配的版本，阅读条款后按页面指引下载。核对下载来源，打开安装程序，等待完成后从开始菜单启动。'],
        ['确认更新已完成', '打开右上角三点菜单，进入「帮助和反馈 → 关于 Microsoft Edge」。按页面提示完成更新，需要时重启浏览器。如果页面显示组织管理，请按管理员指引操作。']
      ],
      check: '能从开始菜单打开 Edge，在“关于”页面读到版本号。遇到安装失败，记下报错内容和系统版本，参考下方官方故障排除说明。',
      quiz: ['开始菜单已有能正常打开的 Edge，接下来最省事的做法是？', ['先卸载浏览器', '重新下载相同版本', '直接在“关于”页检查更新'], 2, '预装版本可以直接检查更新，不必先重新安装。'],
      refs: [
        ['Microsoft Edge 下载', 'https://www.microsoft.com/zh-cn/edge/download'],
        ['Microsoft · 更新设置', 'https://support.microsoft.com/zh-cn/edge/microsoft-edge-update-settings'],
        ['Microsoft · 安装疑难解答', 'https://support.microsoft.com/zh-cn/edge/troubleshooting-tips-for-downloading-installing-and-updating-microsoft-edge']
      ]
    },
    {
      id: 'setup-keepassxc', app: 'keepassxc', title: '安装 KeePassXC', mark: 'lock', tags: '密码管理器 离线 密码库 Windows KDBX',
      faq:[
        ['安装完成后，去哪找 Study.kdbx？', 'Study.kdbx 是这堂课约定的练习库文件名，需要自己创建并选位置保存。若已经保存过，先核对保存目录，避免创建同名文件覆盖原件。', 1],
        ['重新打开库，没看到“图书馆示例”怎么办？', '先确认打开的是刚才保存的同一份练习库，核对文件路径和条目所在的分组。只在虚构练习库里补做保存、锁定和重新打开的检查。', 1]
      ],
      desc: '用空白密码库练习保存与锁定',
      intro: '在自己的 Windows 电脑上熟悉本地密码库。练习只用虚构条目和新建的练习文件，不导入真实账号。',
      steps: [
        ['安装桌面应用', '进入 KeePassXC 官方下载页，选择 Windows 对应的安装程序。检查系统要求后下载，按向导安装，从开始菜单打开 KeePassXC。'],
        ['创建练习库', '选「新建数据库」，取名“练习库”，保留默认设置。为这个空库单独设置一个从未在别处用过的主密码。保存为 Study.kdbx，并记住存放位置。'],
        ['保存后重新打开', '新建一条标题为“图书馆示例”的虚构记录，保存数据库。点击工具栏上的锁定按钮，再用刚才设置的主密码解锁，确认记录还在。']
      ],
      check: '关闭应用后，能找到并重新打开 Study.kdbx，读到示例标题。真实使用前要准备独立备份并妥善保存主密码，主密码遗失可能无法恢复数据。',
      quiz: ['演练锁定和重新打开时，应该使用什么资料？', ['独立练习库和虚构记录', '公司全部账号', '别人发来的密码库'], 0, '独立练习库足够验证保存和解锁流程。练习时无需移动任何真实密码。'],
      refs: [
        ['KeePassXC 官方下载', 'https://keepassxc.org/download/'],
        ['KeePassXC · 入门手册（英文）', 'https://keepassxc.org/docs/KeePassXC_GettingStarted']
      ]
    },
    {
      id: 'setup-bitwarden', app: 'bitwarden', title: '安装 Bitwarden 扩展', mark: 'shield', tags: '浏览器 密码管理 插件 Chrome Firefox Edge',
      faq:[
        ['装了桌面应用，为什么浏览器里没有图标？', '桌面应用和浏览器扩展是两个入口。用目标浏览器打开官方下载页，选对应的浏览器扩展，再核对扩展商店中的产品和发布者。', 0],
        ['扩展列表显示已启用，工具栏上却找不到？', '先从浏览器的扩展菜单打开 Bitwarden。需要常驻入口时再使用固定选项。确认能从扩展菜单打开，就不必重复安装。', 1]
      ],
      desc: '从官方入口找到对应扩展商店',
      intro: '浏览器扩展可以独立于桌面应用安装。这里演示核对发布方、固定入口和查看权限，完成练习无需进入个人密码库。',
      steps: [
        ['从官方产品页出发', '在你常用的浏览器中打开 Bitwarden 下载页，找到 Web Browser 或浏览器扩展区域。选择当前浏览器，进入其对应的官方扩展商店。'],
        ['核对并确认', '对照官方入口、产品名称和开发者信息，阅读商店展示的权限。只有来源和用途都清楚时才点添加或安装。如果企业策略禁止安装，使用单位规定的流程。'],
        ['找到扩展入口', '打开浏览器的扩展管理菜单，确认 Bitwarden 已启用。按需把图标固定到工具栏，点击图标，确认能看到扩展的初始界面，然后关闭弹窗。']
      ],
      check: '在扩展管理页面能找到该扩展及其权限，点图标能看到初始界面。图标未显示时先看扩展菜单，不必重复安装。',
      quiz: ['扩展商店有多个相似名称，怎么降低选错的可能？', ['选搜索结果第一项', '从产品官网进入商店，再核对开发者', '只看图标颜色'], 1, '从已确认的官方页面进入对应商店并核对发布信息，可以减少名称和标志相似造成的误认。'],
      refs: [
        ['Bitwarden 官方下载', 'https://bitwarden.com/download/'],
        ['Bitwarden · 浏览器扩展指南（英文）', 'https://bitwarden.com/help/getting-started-browserext/']
      ]
    },
    {
      id: 'setup-authenticator', app: 'authenticator', title: '安装微软身份验证器', mark: 'user', tags: 'Microsoft Authenticator 手机 Android iPhone iOS MFA 2FA',
      faq:[
        ['初次打开只有“添加账号”，安装失败了吗？', '能打开应用并进入初始界面，本课的安装检查就完成了。应用不会自行知道你想保护哪个账号。实际设置时要遵循对应服务的官方指引。', 0],
        ['为什么装好应用以后，原来的登录方式没有变化？', '安装应用不会改变账号设置。以 GitHub 为例，双重验证需要在账号设置中单独启用并确认，还要妥善保存恢复方式。无需在本站填写任何验证码。', 1]
      ],
      desc: '核对手机应用发布方与安装状态',
      intro: '在手机上安装 Microsoft Authenticator，分清“应用已经安装”和“账号已经启用双重验证”这两件事。此处只完成安装。',
      steps: [
        ['在手机上打开官网说明', '使用下方 Microsoft 支持页面，按照 iOS 或 Android 平台选择可用的官方商店链接。如果所在地区或设备没有受支持的入口，先查看账号服务支持的其他验证方式。'],
        ['核实应用再安装', '在商店核对应用全名和开发者 Microsoft Corporation。点获取或安装，完成后从手机应用列表打开。不要使用陌生消息里提供的应用包。'],
        ['识别初始状态', '阅读隐私提示，确认能进入添加账号的初始界面即可。实际启用双重验证时，应从你自己账号的官方安全设置发起，预先准备好独立的恢复途径。']
      ],
      check: '应用能启动就完成了安装练习。它不会因为装好就自动保护所有账号。不要分享验证码、绑定二维码或恢复码，也不要批准自己没有发起的请求。',
      quiz: ['只安装了验证器，还没有给邮箱设置双重验证。邮箱的状态如何？', ['自动启用了双重验证', '已经完成换机迁移', '需要在邮箱服务中另行设置和确认'], 2, '应用安装和每个账号的安全配置是两个独立步骤。请以账号服务的安全设置为准。'],
      refs: [refs.authenticator, refs.twoFactor]
    },
    {
      id: 'setup-duplicati', app: 'duplicati', title: '安装 Duplicati', mark: 'save-drive', tags: 'Windows 本地备份 版本 还原',
      faq:[
        ['装好后为什么打开的是浏览器？', 'Duplicati 的桌面图形版通过浏览器显示本机管理界面。用开始菜单或托盘图标进入本机界面即可，练习不需要把它开放到网络。', 1],
        ['还原页面默认选了原路径，可以直接继续吗？', '这次练习要保留原笔记。选择其他还原位置，指向准备好的“恢复结果”空文件夹。还原后打开文件，核对房间 B12 和蓝色文件夹。', 3]
      ],
      desc: '给一份笔记做本地备份并还原',
      intro: '准备三个互相独立的空文件夹，分别叫“原始笔记”“备份目标”和“恢复结果”。下载 notes-v1.txt，放进“原始笔记”。',
      files: ['notes-v1.txt'],
      steps: [
        ['安装并打开管理界面', '从 Duplicati 官网选择兼容的 Windows 稳定版安装程序，按向导安装。通过开始菜单或托盘图标打开本机管理界面，按首次启动提示设置保护，保持仅在本机使用。'],
        ['建立小型备份任务', '选择添加新备份，命名“笔记演练”。按向导设置并妥善保存独立的备份口令，目标选本地文件夹“备份目标”。源文件只选“原始笔记”目录。关闭自动计划，保存并手动运行一次。'],
        ['恢复到空目录', '等任务完成，进入还原界面，选择“笔记演练”刚完成的版本，勾选 notes-v1.txt。将还原位置改为“恢复结果”，确认没有指向源目录，再开始还原。']
      ],
      check: '在“恢复结果”中打开笔记，找到 B12 和 blue folder。对照原件，检查会议室与文件夹颜色是否相同。真实备份请另外准备独立介质。',
      quiz: ['第一次恢复演练，怎样保留原笔记便于比较？', ['选择单独的空目录恢复', '直接覆盖原目录', '先删掉源文件'], 0, '单独恢复后可以同时打开原件和还原件进行核对，也能避免覆盖当前版本。'],
      refs: [
        ['Duplicati 官方下载', 'https://duplicati.com/download'],
        ['安装说明（英文）', 'https://docs.duplicati.com/getting-started/installation'],
        ['新建备份（英文）', 'https://docs.duplicati.com/getting-started/set-up-a-backup-in-the-ui'], refs.restore
      ]
    }
  ];
  const practice = [
    {
      id:'missing-style', title:'网页有文字，样式去哪了', mark:'app-window', tags:'CSS HTML HTTP 200 304 404 网页资源 排查 样式表',
      desc:'对照加载记录和发布清单，定位缺失的样式表',
      intro:'更新读书会网站后，文章还能阅读，标题字号和排版却都变了。下面是发布清单的节选。结合 web-load.csv，找出应该先核对的文件。',
      files:['web-load.csv'],
      sample:['这次发布包含的文件','/guide/index.html\n/assets/main.css\n/assets/mark.svg\n/assets/cover.webp'],
      steps:[
        ['找到负责排版的资源', '在加载记录中看 kind 列。html 对应正文，stylesheet 对应样式表，image 是图片。请求正文得到 200，只说明这次正文请求成功，每一项资源都有各自的响应。'],
        ['逐字比对路径', '样式表请求的是 /assets/site.css，响应为 404。发布清单中的样式表却叫 /assets/main.css。图标返回 304 表示条件请求可以复用缓存版本，先不要把它当成故障。'],
        ['验证修订结果', '请维护者确认 main.css 是本次预期样式后，统一页面引用和发布文件名。复核时要看加载记录里实际请求的路径、样式响应，以及页面中的字号和布局，三者缺一不可。']
      ],
      check:'可提交一条记录“正文返回 200，/assets/site.css 返回 404，发布清单只有 main.css。请核对样式引用，修订后复查排版”。',
      quiz:['修订后样式表请求返回 200，下一步最有用的检查是什么？',['只查看网页标题','确认样式内容与这次发布一致，并对照预期检查排版','只查看图标是不是 304'],1,'状态码描述请求结果。旧样式或内容不对的文件也可能请求成功，还需要检查实际显示。'],
      refs:[httpRef, ['MDN · 404 Not Found','https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Reference/Status/404'], ['MDN · 304 Not Modified','https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Reference/Status/304']]
    },
    {
      id:'merge-time', title:'把跨时区记录排成时间线', mark:'events', tags:'发布事件 ISO 8601 RFC 3339 UTC 时区 北京时间 复盘 日志 JSON',
      desc:'跨过午夜，算清收到反馈到恢复的时间',
      intro:'R17 的发布记录来自两个系统。假设两边的时钟准确，只有时区不同。请按真实发生顺序整理四个事件，并计算收到反馈到恢复用了几分钟。',
      files:['rollout.json'],
      sample:['事件名称','start     开始发布      deployed  部署完成\nnotice    收到反馈      restored  服务恢复'],
      steps:[
        ['先抄完整时间', '打开 rollout.json，核对发布编号 R17。保留事件名、年月日和时区后缀。Z 表示 UTC，+08:00 表示当地时间比 UTC 快 8 小时。数组里列出的顺序与实际先后无关。'],
        ['统一到北京时间', '给 Z 结尾的两条记录加 8 小时。5 月 15 日 15:58 变为当天 23:58，16:04 则变为次日 00:04。另两条已经是 +08:00，可以直接使用。'],
        ['选对计时起点', '依次为 23:58 开始、次日 00:01 部署完成、00:04 收到反馈、00:12 服务恢复。从反馈到恢复是 8 分钟。记录里没有故障开始的确切时刻，不能据此断定中断了 8 分钟。']
      ],
      check:'交接时注明使用 UTC+8，日期跨越 5 月 15 日和 16 日。写清统计的是“收到反馈至恢复”，保留原始时间供复核。',
      quiz:['从开始发布到部署完成经过多久？',['3 分钟','8 分钟','14 分钟'],0,'北京时间 23:58 到午夜有 2 分钟，再到次日 00:01 还有 1 分钟。14 分钟是开始发布到服务恢复的间隔。'],
      refs:[timeRef]
    },
    {
      id:'role-map', title:'给编辑部重排权限', mark:'shield', tags:'访问控制 权限设计 角色 读写 发布 最小权限 RBAC CSV',
      desc:'按三份岗位说明，找出多给和漏给的权限',
      intro:'校刊编辑部把撰稿、校对和发布交给三个人。roles.csv 记录了现有权限，yes 表示有权限。请按约定调整表格，让每个岗位恰好能完成自己的工作。',
      files:['roles.csv'],
      sample:['本期分工 · 三项权限互相独立','作者 author        阅读、修改自己的草稿\n校对 proofreader   阅读分配的稿件，在线下反馈\n发布 publisher     阅读并发布审定稿，不改正文'],
      steps:[
        ['把动作拆开', '把 read、edit、publish 分别译成阅读、修改和发布。题目中三项彼此独立，允许发布不会自动带来阅读权。先按岗位说明写出每行需要的动作。'],
        ['比较现有分配', '作者多了发布权。校对只需阅读，现有分配符合要求。发布员缺少阅读权，另有不需要的修改权。总共要调整三个格子。'],
        ['补上适用范围', '这张表只列动作。还应在制度和应用中限定可以处理哪些稿件，例如作者只能编辑自己的草稿，发布员只能发布已经审定的稿件。换岗后重新核对授权。']
      ],
      check:'最终作者有阅读和修改，校对只有阅读，发布员有阅读和发布。记录调整理由、责任人和下次复查日期。',
      quiz:['校对员不再参与下一期，首先应怎样处理？',['保留长期阅读权以备不时之需','再加上发布权','按职责变化撤销不再需要的稿件访问权'],2,'授权应随任务范围和期限调整。只减少某个动作，未必能覆盖换岗后的全部变化。'],
      refs:[roleRef]
    },
    {
      id:'dependency-check', title:'核对项目依赖清单', mark:'file-code-2', tags:'软件供应链 依赖管理 锁文件 直接依赖 间接依赖 JSON 版本核对 npm',
      desc:'从三条记录中找出需要补充说明的版本差异',
      intro:'读书会网站准备交接。项目约定直接依赖必须与申请的确切版本一致。请读 inventory.json，标出需要确认的包。所有包名均为示例，无须安装或运行。',
      files:['inventory.json'],
      sample:['清单字段 · 本课简化格式','direct        项目申请的直接依赖和确切版本\nresolved      本次交接记录的实际版本\ndependencies  该包又依赖的其他包'],
      steps:[
        ['先列直接依赖', '在 direct 中找到 demo-layout 和 demo-notes。项目分别申请了 2.4.0 和 1.8.0。本题约定使用确切版本，真实项目还要看其版本范围规则。'],
        ['再核对实际记录', '在 resolved 中按名称逐条比对。demo-layout 为 2.4.0，与申请一致。demo-notes 为 1.7.0，与 1.8.0 不同。保留这两个值，向维护者确认清单是否来自同一批次。'],
        ['追溯多出来的一项', 'demo-layout 的 dependencies 中列出了 demo-palette，因此它是间接依赖。对照真实项目时应查看对应版本的依赖声明、锁文件和构建记录。清单差异本身不能证明软件不安全。']
      ],
      check:'交接摘要可以写成“申请的两项直接依赖，一项一致，一项待核对。demo-notes 申请 1.8.0，记录 1.7.0。另有一项由 demo-layout 引入的间接依赖”。',
      quiz:['demo-palette 为什么出现在实际记录里？',['它一定是项目直接申请的','它由 demo-layout 引入','它的版本号最高，所以自动出现'],1,'从 demo-layout 的 dependencies 可以看出依赖关系。直接或间接取决于谁引用了它。'],
      refs:[['GitHub · 关于依赖关系图','https://docs.github.com/zh/code-security/supply-chain-security/understanding-your-software-supply-chain/about-the-dependency-graph'],['npm · package-lock.json（英文）','https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/']]
    },
    {
      id: 'independent-check', title: '快递通知可信吗', mark: 'message', tags: '反诈 钓鱼 短信 验证码 隐私',
      desc: '用独立渠道核实一条催款消息',
      intro: '你确实在等一个包裹。手机收到下面这条模拟短信，没有显示运单号。先判断你能从短信里确认哪些事，再决定下一步。',
      sample: ['模拟短信', '您的包裹地址不完整，请在 20 分钟内补付 1 元修改费，超时退回。'],
      steps: [
        ['把事实和说法分开', '能确认的事实是你有一个待收包裹，并且收到了消息。地址是否有误、收费是否真实、发信人是否属于快递公司，都还没有独立证据。'],
        ['离开消息核对订单', '先不使用消息里的链接或联系方式。直接打开自己平时使用的购物平台，在订单里核实承运商和物流状态。有疑问时从订单页进入官方客服。'],
        ['根据结果处理', '如果官方渠道确认无需补款，按手机或平台的举报功能处理。若已经支付或泄露信息，及时通过官方渠道联系银行或相关服务，保留必要记录，避免转发个人信息。']
      ],
      check: '这条消息本身不足以确认欠费。恰好有包裹、金额只有一元和处理时间紧，都不能替代订单核实。',
      quiz: ['哪一条信息更适合作为是否需要处理的依据？', ['短信有明确倒计时', '购物平台订单页及官方客服的核实结果', '消息写得很像快递公司'], 1, '独立进入已知服务，可以用自己的订单核对消息里的要求。倒计时和文字风格无法证明身份。'],
      refs: [refs.fraud]
    },
    {
      id: 'share-image', title: '发图前检查隐私', mark: 'files', tags: '隐私 截图 照片 位置 EXIF 脱敏',
      desc: '把求助截图缩减到必要信息',
      intro: '你准备公开一张软件错误截图。图上除了报错信息，还有个人头像、邮箱和另一扇聊天窗口。对方只需要软件版本、故障现象和错误编号。',
      sample: ['准备保留的文字', 'StudyNotes 2.1  ·  保存失败  ·  E104'],
      steps: [
        ['先考虑只贴文字', '本例可以直接把版本和错误提示抄成一行。这样能保留对方需要的线索，也不用公开整张屏幕。'],
        ['确实需要图片时', '用截图工具重新框选必要区域，避开账号、路径、聊天和通知。另存为新文件。若是手机拍摄的照片，还要检查位置信息和共享选项。'],
        ['用接收方视角复查', '打开最终要发送的那一份，放大检查边角、标题栏和背景。再次核对选中的附件，确认没有误选原图或包含其他页面的文档。']
      ],
      check: '本例只需发送“StudyNotes 2.1，保存失败，E104”。使用图片时，确认最终副本没有附带无关的个人信息。',
      quiz: ['已裁出一份新图，发送前最重要的一步是？', ['只看原始截图', '把两份图一起发出去', '打开最终附件核对内容和共享信息'], 2, '最终附件决定接收者实际能看到什么。保存新副本后仍可能误选原图。'],
      refs: [
        ['Microsoft · 截图工具', 'https://support.microsoft.com/zh-cn/windows/apps/use-snipping-tool-to-capture-screenshots'],
        ['Apple · 管理照片位置信息', 'https://support.apple.com/zh-cn/guide/personal-safety/ips0d7a5df82/web']
      ]
    },
    {
      id: 'restore-copy', title: '找回昨天的笔记', mark: 'history', tags: '版本 恢复 还原 备份 答案',
      desc: '对照两个版本，保留今天的修改',
      intro: '昨天的笔记写着会议地点 B12，今天改成了 C08。你想找回昨天要带的文件夹颜色，同时保留今天的地点。',
      files: ['notes-v1.txt', 'notes-v2.txt'],
      sample: ['两份示例笔记', 'notes-v1.txt   昨天的备份\nnotes-v2.txt   今天使用的版本'],
      steps: [
        ['先把两个版本隔开', '分别打开 notes-v1.txt 和 notes-v2.txt。确认 v2 的会议室为 C08。新建空目录“恢复结果”，把第一版笔记复制到里面，保留两份原件。'],
        ['比较关键内容', '在恢复出的副本里查找 Bring 一行，读到 blue folder。当前 v2 写的是 green folder。你只需要从旧版取回颜色，没必要把今天的笔记整个替换掉。'],
        ['记录差异', '在“恢复结果”中新建一份说明，写上昨天是 B12 和蓝色，今天是 C08 和绿色。重新打开 v2，确认 C08 仍在。真实操作中把复制旧版换成备份软件的按版本还原。']
      ],
      check: '昨天要带蓝色文件夹。今天的会议室仍为 C08，v1 和 v2 两个原始文件都没有被改写。',
      quiz: ['想取回旧版的一行内容，同时保留最新版，怎么做？', ['先还原到独立目录，再对比', '用昨天的版本覆盖今天的版本', '只打开最新版推测旧内容'], 0, '单独恢复可以同时查看两个时间点，也不会丢掉今天更新的会议室信息。'],
      refs: [refs.history, refs.restore]
    },
    {
      id: 'mismatched-file', title: '校验不一致怎么办', mark: 'hash', tags: '文件 摘要 SHA-256 SHA256 版本 下载 答案',
      desc: '核对笔记版本与校验值',
      intro: '小林选了 notes-v2.txt，却拿 v1 的校验值作对照。工具提示不一致。这个结果能否直接说明文件被恶意改动？',
      files: ['SHA256SUMS.txt', 'notes-v1.txt', 'notes-v2.txt'],
      sample: ['notes-v2.txt 的 SHA-256', '5fd1ae17b58a9af869d27c7168add1b0563c9dce35429ca83daca97384c78082'],
      steps: [
        ['明确校验的对象', '打开 SHA256SUMS.txt，找到以 notes-v1.txt 和 notes-v2.txt 结尾的两行。两份笔记的版本号和内容不同。文件内容应与清单中同一版本的摘要核对。'],
        ['重新配对', '点「打开文件校验」，本课会填入 v2 的期望值。先选择 v1 的笔记观察不一致，再选 v2 的笔记核对结果。只需更换文件，不要改动样本。'],
        ['保留判断的边界', '样例中不匹配来自版本选错。真实下载若仍与可信渠道为同一版本公布的完整摘要不符，先停止使用，核对平台与版本，再从官方来源重新获取或询问发布方。']
      ],
      check: 'v2 应与本课给出的摘要一致，v1 应不同。单独一个“不一致”只能说明两者不匹配，无法指出原因。',
      quiz: ['两份文件的 SHA-256 校验值不同，当前可以直接确认什么？', ['其中一份肯定有恶意行为', '两份文件的内容存在差异', '校验程序一定有故障'], 1, '对相同算法而言，内容一致应产生相同摘要。这里两份文件本来就记录了不同地点。'],
      refs: [refs.hash]
    },
    {
      id: 'avatar-rules', title: '设计头像上传规则', mark: 'shield', tags: '文件上传 安全开发 服务端 后端 图片 头像 合规 修复',
      desc: '把格式、大小和保存要求写清楚',
      intro: '班级相册要支持换头像。需求只写了“上传一张图片”。作为开发者，你要把它补成产品、前端、后端都能照着实现的验收规则。',
      sample: ['本例的产品约定', '每人一个头像 · JPEG 或 PNG · 最多 2 MiB\n可见范围为本班成员'],
      steps: [
        ['写出用户能理解的提示', '在选择文件的按钮旁写明格式、容量和可见范围。文件选择器可以提示 JPEG 和 PNG。保存失败时，告诉用户可选的格式和大小，保留原头像。'],
        ['明确服务端的职责', '服务端确认本人拥有修改资格，限制文件大小，按业务允许的格式读取并验证图片，约束图像尺寸和处理资源。由服务端分配存储名，文件放入专用、不可执行的存储位置。'],
        ['定义正常使用的验收结果', '用符合约定的普通示例头像保存，确认个人页能看到新图。换图后刷新，应看到更新版本。取消选择不改变旧图。验收记录只保存结果和版本号，避免留存个人照片。']
      ],
      check: '一份完整规则应交代谁可以改、允许什么内容、由哪里确认、放到哪里、谁能查看，以及未完成保存时如何保护原有数据。2 MiB 是本例约定。',
      quiz: ['用户选好头像后，哪一层应负责作出最终的保存决定？', ['文件选择窗口', '页面说明文字', '有权执行业务规则的服务端'], 2, '选择窗口可以帮助用户选文件。服务端负责授权、格式和资源限制，并决定是否保存。'],
      refs: [refs.upload, ['MDN · 文件选择控件', 'https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/input/file']]
    },
    {
      id: 'private-files', title: '谁能查看申请附件', mark: 'disk', tags: '权限管理 最小权限 私有文件 授权 文档 数据保留',
      desc: '给私有附件制定访问与清理规则',
      intro: '社团系统要收集申请表。小周提交表格，老师负责审批，社团统计员只关心总人数。请给三种角色分配合适的查看范围。',
      sample: ['本例的业务要求', '申请人查看本人的申请\n审批人办理分配给自己的申请\n统计员只需人数'],
      steps: [
        ['逐项对应工作职责', '申请人可看自己的材料，审批人仅在任务需要时看分配的材料。给统计员提供汇总数字即可。职责不清楚时先不开放原件，等负责人明确用途。'],
        ['把查看范围落实到服务', '将原件放在私有存储中。每次提供文件时，由应用按当前身份、任务关系和授权状态决定是否提供。记录必要的处理结果，避免把完整表单写进普通运行日志。'],
        ['约定何时结束访问', '审批任务结束后收回临时权益。由业务负责人按适用要求确定保留期、删除条件和备份清理方式。在交接文档里写明负责人和复核时间。']
      ],
      check: '写出的权限表应能让统计员拿到人数，同时不接触申请表原件。审批职责变化时，访问范围也要随之调整。',
      quiz: ['社团统计员每周只需要一项报名总数，最合适的交付物是什么？', ['报名总数汇总表', '包含全部申请表的压缩包', '审批人的完整工作目录'], 0, '按任务提供所需的最少数据即可。汇总数字满足统计目的，并减少个人资料流转。'],
      refs: [['Microsoft · 应用授权简介', 'https://learn.microsoft.com/zh-cn/aspnet/core/security/authorization/introduction'], refs.upload]
    },
    {
      id: 'redact-report', title: '写一份可分享的日志', mark: 'events', tags: '脱敏 日志 隐私 备份 求助',
      desc: '留下排错线索，去掉个人信息',
      intro: '本课的 report.txt 有一行虚构记录。支持人员只需要知道时间、版本、级别、任务和现象。怎样改写才能发给他们？',
      files: ['report.txt'],
      sample: ['虚构日志中的字段', 'StudyBackup 2.1  |  B17  |  WARN\nDestination unavailable\ncontact=reader@example.org\nfile=June-family-notes.txt'],
      steps: [
        ['从排查问题倒推字段', '此次要查的是备份目标暂时不可用。保留时间及其时区、软件版本、警告等级和任务代号，便于支持人员在同一时间段定位问题。'],
        ['在副本里改写', '新建一段文字，把邮箱和文件名整项省略。示例中的 B17 是虚构代号。若真实编号能关联个人或内部业务，先用一致的匿名代号替换。'],
        ['确认传递范围', '回读一次，只发整理后的片段。检查是否附上了原日志、其他窗口截图或无关的个人信息。真实工作资料还需要按单位允许的渠道分享。']
      ],
      check: '参考写法为“2026-05-16 02:10 UTC，StudyBackup 2.1，任务 B17，WARN，备份目标暂不可用”。这已经保留了本题所需字段。',
      quiz: ['本例中，哪一组字段能直接删掉而不影响已说明的排查目的？', ['发生时间与时区', '联系人邮箱与私人文件名', '软件版本与警告内容'], 1, '邮箱和私人文件名与问题定位无关。版本、时间和提示内容能帮助还原当时的情况。'],
      refs: [refs.redaction]
    },
    {
      id: 'read-tests', title: '没有失败就能验收吗', mark: 'list', tags: 'JUnit XML security-fix 报告 回归测试 工单 测试用例',
      desc: '核对通过、失败和跳过的用例',
      intro: '头像功能的工单要求保存、读取和删除都要通过。本课的 results.xml 报告显示失败数为零。你会如何填写这次的交接记录？',
      files: ['results.xml'],
      sample: ['Profile 测试套件', 'tests="4"   failures="0"   errors="0"   skipped="1"\nremove_avatar   →   skipped (Fixture not available)'],
      steps: [
        ['核对每条结果', '点开 results.xml，查看四个 testcase 节点。显示名称保存、头像保存、头像读取有通过记录，头像删除 remove_avatar 下有 skipped，原因是测试准备条件未满足。'],
        ['对照工单范围', '工单包含删除功能。此次没有执行对应的用例，不能把它算作通过。记录需要补齐的测试数据，请负责人在目标版本上重新运行这条功能用例。'],
        ['用 security-fix 复核', '也可以下载本站的 security-fix，按项目文档里的「安装与使用」说明解压。将示例 results.xml 复制到含有 SKILL.md 的目录，在这个目录用下方命令查看摘要。统计结果还需要与实际工单范围核对。']
      ],
      command: 'python scripts/junit.py --summary results.xml',
      check: '建议写成“共 4 项，通过 3 项，失败 0 项，错误 0 项，跳过 1 项。头像删除待复验，暂不关闭工单”。',
      quiz: ['这份报告还缺少哪项验收证据？', ['头像读取通过记录', '头像保存通过记录', '头像删除实际执行并通过的记录'], 2, 'remove_avatar 被标记为跳过。失败计数为零无法证明这条用例已经运行。'],
      refs: [['security-fix 下载与安装', './#downloads'], ['Microsoft · 单元测试实践', 'https://learn.microsoft.com/zh-cn/dotnet/core/testing/unit-testing-best-practices']]
    }
  ];

  const tracks = [
    {id: 'basics', name: '基础入门', icon: 'book-open', lessons: basics},
    {id: 'install', name: '安装教程', icon: 'download', lessons: install},
    {id: 'practice', name: '案例练习', icon: 'list-checks', lessons: practice}
  ];
  const lessons = tracks.flatMap(track => track.lessons.map((lesson, index) => ({...lesson, track, index})));
  const paths = [
    {id:'path-web', title:'看懂一次网页加载', desc:'从网址、IP 到 HTTP，最后用加载记录找回丢失的样式。',
      ids:['first-page','local-network','dns-cache','http-status','https','same-origin','missing-style']},
    {id:'path-dev', title:'搭好 Windows 开发环境', desc:'确认系统状态，装好编辑器和命令行工具，再核对项目依赖。',
      ids:['updates','setup-terminal','setup-code','setup-git','setup-python','dependency-check']},
    {id:'path-browser', title:'管理浏览器与隐私', desc:'比较三种浏览器的安装方法，再检查站点权限和截图隐私。可按需安装。',
      ids:['setup-edge','setup-chrome','setup-firefox','site-permissions','share-image']},
    {id:'path-account', title:'保护账号与登录', desc:'规划备用登录方式，比较两种密码管理工具，独立核实通知。',
      ids:['account','setup-keepassxc','setup-bitwarden','setup-authenticator','independent-check']},
    {id:'path-backup', title:'备份并还原一份文件', desc:'从解压、校验到还原，确认找回的文件版本正确。',
      ids:['backup-basics','setup-7zip','hash-check','mismatched-file','setup-duplicati','restore-copy']},
    {id:'path-access', title:'为应用分配权限', desc:'从头像和申请附件入手，给三个岗位分配恰当的权限。',
      ids:['avatar-rules','private-files','role-map']},
    {id:'path-logs', title:'读日志，写交接记录', desc:'还原事件顺序，整理可分享的日志，读懂测试结果。',
      ids:['event-time','merge-time','redact-report','read-tests']}
  ];
  window.academy = {tracks, lessons, paths};
  if (window.directory) {
    window.directory.learn.unshift(...lessons.map(lesson => [
      'lesson-' + lesson.id, lesson.title, lesson.desc, lesson.mark, 'learn.html#' + lesson.id,
      ['新手学堂', lesson.track.name, lesson.tags, ...(lesson.files || [])].join(' ')
    ]));
  }
})();
