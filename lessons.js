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
      id: 'setup-7zip', app: 'sevenzip', title: '安装 7-Zip', mark: '7zip', tags: 'Windows 解压 ZIP 7zip 压缩包',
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
      intro: '你准备公开一张软件错误截图。图上有错误编号、个人头像、邮箱和另一扇聊天窗口。对方只需要软件版本和错误编号。',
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
  window.academy = {tracks, lessons};
  if (window.directory) {
    window.directory.learn.unshift(...lessons.map(lesson => [
      'lesson-' + lesson.id, lesson.title, lesson.desc, lesson.mark, 'learn.html#' + lesson.id,
      ['新手学堂', lesson.track.name, lesson.tags, ...(lesson.files || [])].join(' ')
    ]));
  }
})();
