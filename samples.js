// Standalone previews of the fictional exercise files.
window.samples = {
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
