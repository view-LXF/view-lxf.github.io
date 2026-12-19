// Standalone previews of the fictional exercise files.
window.samples = {
  "web-load.csv": {
    "id": "web-data",
    "title": "网页加载记录",
    "desc": "逐行核对网页、样式和图片的响应",
    "icon": "file-spreadsheet",
    "url": "downloads/samples/web-load.csv",
    "size": 122,
    "text": "path,kind,status\n/guide/,html,200\n/assets/site.css,stylesheet,404\n/assets/mark.svg,image,304\n/assets/cover.webp,image,200\n"
  },
  "rollout.json": {
    "id": "rollout-data",
    "title": "发布事件时间线",
    "desc": "把四条跨时区记录排成同一条时间线",
    "icon": "file-code-2",
    "url": "downloads/samples/rollout.json",
    "size": 354,
    "text": "{\n  \"release\": \"R17\",\n  \"events\": [\n    {\n      \"event\": \"notice\",\n      \"time\": \"2026-05-15T16:04:00Z\"\n    },\n    {\n      \"event\": \"restored\",\n      \"time\": \"2026-05-16T00:12:00+08:00\"\n    },\n    {\n      \"event\": \"start\",\n      \"time\": \"2026-05-15T15:58:00Z\"\n    },\n    {\n      \"event\": \"deployed\",\n      \"time\": \"2026-05-16T00:01:00+08:00\"\n    }\n  ]\n}\n"
  },
  "roles.csv": {
    "id": "role-data",
    "title": "编辑部权限表",
    "desc": "对照岗位分工，调整多给和少给的权限",
    "icon": "file-spreadsheet",
    "url": "downloads/samples/roles.csv",
    "size": 85,
    "text": "role,read,edit,publish\nauthor,yes,yes,yes\nproofreader,yes,no,no\npublisher,no,yes,yes\n"
  },
  "inventory.json": {
    "id": "inventory-data",
    "title": "项目依赖清单",
    "desc": "比较申请版本和实际采用的版本",
    "icon": "file-code-2",
    "url": "downloads/samples/inventory.json",
    "size": 434,
    "text": "{\n  \"project\": \"Reading Room\",\n  \"direct\": {\n    \"demo-layout\": \"2.4.0\",\n    \"demo-notes\": \"1.8.0\"\n  },\n  \"resolved\": [\n    {\n      \"name\": \"demo-layout\",\n      \"version\": \"2.4.0\",\n      \"dependencies\": [\n        \"demo-palette\"\n      ]\n    },\n    {\n      \"name\": \"demo-notes\",\n      \"version\": \"1.7.0\",\n      \"dependencies\": []\n    },\n    {\n      \"name\": \"demo-palette\",\n      \"version\": \"3.1.2\",\n      \"dependencies\": []\n    }\n  ]\n}\n"
  },
  "events.csv": {
    "id": "events-data",
    "title": "备份事件记录",
    "desc": "按时间和编号整理任务进度",
    "icon": "file-spreadsheet",
    "url": "downloads/samples/events.csv",
    "size": 320,
    "text": "time_utc,source,level,task_id,message\n2026-05-16T02:09:00Z,StudyBackup,INFO,B17,Started\n2026-05-16T02:10:00Z,StudyBackup,WARN,B17,Destination unavailable\n2026-05-16T02:10:30Z,Calendar,INFO,C24,Saved\n2026-05-16T02:12:00Z,StudyBackup,INFO,B17,Destination available\n2026-05-16T02:13:00Z,StudyBackup,INFO,B17,Copy completed\n"
  },
  "results.xml": {
    "id": "test-data",
    "title": "JUnit 测试报告",
    "desc": "核对 4 条用例的执行结果",
    "icon": "file-code-2",
    "url": "downloads/samples/results.xml",
    "size": 405,
    "text": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<testsuite name=\"Profile\" tests=\"4\" failures=\"0\" errors=\"0\" skipped=\"1\">\n  <testcase classname=\"Profile\" name=\"save_display_name\"/>\n  <testcase classname=\"Profile\" name=\"save_avatar\"/>\n  <testcase classname=\"Profile\" name=\"load_avatar\"/>\n  <testcase classname=\"Profile\" name=\"remove_avatar\">\n    <skipped message=\"Fixture not available\"/>\n  </testcase>\n</testsuite>\n"
  },
  "report.txt": {
    "id": "log-data",
    "title": "日志脱敏示例",
    "desc": "练习整理一条求助信息",
    "icon": "file-text",
    "url": "downloads/samples/report.txt",
    "size": 136,
    "text": "2026-05-16T02:10:00Z | StudyBackup 2.1 | B17 | WARN | Destination unavailable | contact=reader@example.org | file=June-family-notes.txt\n"
  },
  "notes-v1.txt": {
    "id": "note-1",
    "title": "会议笔记 · 第一版",
    "desc": "昨天的笔记，会议室 B12",
    "icon": "file-text",
    "url": "downloads/samples/notes-v1.txt",
    "size": 54,
    "text": "Course notes\nMeeting room: B12\nBring the blue folder.\n"
  },
  "notes-v2.txt": {
    "id": "note-2",
    "title": "会议笔记 · 第二版",
    "desc": "今天的笔记，会议室 C08",
    "icon": "file-text",
    "url": "downloads/samples/notes-v2.txt",
    "size": 55,
    "text": "Course notes\nMeeting room: C08\nBring the green folder.\n"
  },
  "SHA256SUMS.txt": {
    "id": "digest-data",
    "title": "笔记校验清单",
    "desc": "比对两份笔记的 SHA-256",
    "icon": "file-check-2",
    "url": "downloads/samples/SHA256SUMS.txt",
    "size": 158,
    "text": "bc66d1afdebb07bb10def492b05ed3d237fbef8a0140352b9c067468f2fdcb71  notes-v1.txt\n5fd1ae17b58a9af869d27c7168add1b0563c9dce35429ca83daca97384c78082  notes-v2.txt\n"
  },
  "note-example.zip": {
    "id": "zip-demo",
    "title": "解压示例",
    "desc": "压缩包里只有第一版笔记",
    "icon": "file-archive",
    "url": "downloads/samples/note-example.zip",
    "size": 175,
    "text": "note-example.zip\n  └─ notes-v1.txt"
  }
};

// Readable copies of the two extra documents in the legacy study pack.
window.legacyText={
  "old-notes": {
    "title": "旧版练习说明",
    "name": "README.txt",
    "desc": "对应旧版学习手册中的练习。下方文件名沿用旧版写法。",
    "text": "SECURITY · 新手学堂\nhttps://view-lxf.github.io/learn.html\n\n文件全部是虚构示例，用文本编辑器就能看，不用登录，也不用执行程序。\n请先解压到新的空文件夹。核对摘要前别用编辑器重新保存样本。\n\nv1/notes.txt 和 v2/notes.txt\n两场会议的笔记。对比内容和 SHA-256，尝试把旧版恢复到新位置。\nhttps://view-lxf.github.io/learn.html#restore-copy\n\nevents.csv\n找出任务 B17 的开始、警告和完成时刻。时间使用 UTC。\nhttps://view-lxf.github.io/learn.html#event-time\n\nreport.txt\n保留能定位问题的字段，改写一条可分享的求助信息。\nhttps://view-lxf.github.io/learn.html#redact-report\n\nresults.xml\n核对四条回归用例。计算通过和跳过各有几条，标出仍需复验的功能。\nhttps://view-lxf.github.io/learn.html#read-tests\n\nSHA256SUMS.txt\n本包其余文件的 SHA-256。只用于比较内容是否一致，不代表来源可信。\nhttps://view-lxf.github.io/learn.html#hash-check\n"
  },
  "old-checks": {
    "title": "旧版文件校验清单",
    "name": "SHA256SUMS.txt",
    "desc": "这份清单对应旧版目录中的文件，含练习说明的摘要。",
    "text": "bc66d1afdebb07bb10def492b05ed3d237fbef8a0140352b9c067468f2fdcb71  v1/notes.txt\n5fd1ae17b58a9af869d27c7168add1b0563c9dce35429ca83daca97384c78082  v2/notes.txt\n24df9210ac148c23834572ab1d3a55d216c0ee8c68e94c7f2ca1d0ccca360e4f  events.csv\n57bec9ca2cb47321df14688f892bd7ff573ed534415c080720c1ae103cbb75ba  report.txt\n80cab85bc2c95a8394c00ad33df794795076a8265b0994b2f4580ae8e7507dfb  results.xml\n3d3a3614353e8af94cd0c421fc3ffe962d58b25e60542eeaec0b1b953d715ca6  README.txt\n"
  }
};
