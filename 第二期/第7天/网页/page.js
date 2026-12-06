/* 风格卡
参考来源：第 5/6 天已定稿网页，主色 #009FE9。
一句话风格：同一套且曼蓝。第 7 天换两根轴：动效改为 calm（第 6 天是 flow），卡片改为 line（第 6 天是 paper），仍无渐变。
色彩：底 #F5FAFD / 次底 #E7F4FB / 卡片 #FFFFFF / 字 #0B2E47 / 强调 #009FE9
课堂内容与作业分节；本包无炼功令明白写清。
本页是第 7 天单日预览。
*/
window.PAGE = {
  title: "第二期 · 第 7 天听课笔记",
  brand: "且曼学院",
  mode: "light",
  sectionNumbers: true,
  style: {
    preset: "indigo",
    accent: "#009FE9",
    palette: {
      light: {
        bg: "#F5FAFD",
        bg2: "#E7F4FB",
        card: "#FFFFFF",
        fg: "#0B2E47",
        fg2: "#1F4E6E",
        mute: "#5A7A90",
        line: "#C5D9E6",
        accent: "#009FE9",
        accent2: "#0077B3",
        accentText: "#0B2E47"
      },
      dark: {
        bg: "#0B2E47",
        bg2: "#0E3A5A",
        card: "#123F5C",
        fg: "#F2F8FC",
        fg2: "#C5DCEB",
        mute: "#8AADC2",
        line: "#1C5A7A",
        accent: "#009FE9",
        accent2: "#7FD2F5",
        accentText: "#0B2E47"
      },
      series: ["acc", "#0B2E47", "#4DB6E8", "#0077B3", "#8AADC2", "#1A5270", "#7FD2F5", "#5A7A90"]
    },
    font: "sans-serif",
    hero: "left",
    heading: "rule",
    cards: "line",
    motion: "calm",
    ornament: "none",
    particles: "none",
    texture: "none",
    corners: "soft",
    density: "normal",
    fontFamily: '"Noto Serif CJK SC", "Noto Serif SC", "Songti SC", "STSong", serif',
    bodyFont: '"Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", sans-serif'
  },
  css: ':root{--sans:"Noto Sans CJK SC","Noto Sans SC","PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,sans-serif;--serif:"Noto Serif CJK SC","Noto Serif SC",serif;--sec-pad:clamp(64px,8vw,112px);--stack:clamp(24px,3.2vw,40px);--gap:clamp(12px,1.4vw,18px)}.vp-hero{min-height:0;align-items:flex-start;padding:calc(var(--nav-h) + 44px) 0 52px}.vp-hero .vp-h1{letter-spacing:.04em;line-height:1.22;font-size:clamp(34px,5.4vw,76px);margin:16px 0 14px;max-width:16em}.vp-sub{font-size:clamp(16px,1.5vw,18px);line-height:1.7;margin:0 0 22px;max-width:42em}.vp-hero-stats{margin-top:36px;max-width:860px}.vp-h2{font-size:clamp(26px,3.6vw,44px);line-height:1.22;letter-spacing:-.02em}.vp-lead{font-size:clamp(16px,1.35vw,18px);line-height:1.7;margin-top:14px}.vp-lead,.vp-sub,.vp-card p,.vp-text{max-width:44em;line-height:1.7}.vp-text,.vp-card p{font-size:15px}.vp-card::after{content:none}#homework .vp-grid,#notice .vp-grid,#tools .vp-grid{gap:16px;align-items:stretch}#homework .vp-grid>.vp-card,#notice .vp-grid>.vp-card,#tools .vp-grid>.vp-card{height:100%;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);box-shadow:none}#homework .vp-card .vp-num,#notice .vp-card .vp-num{color:var(--acc);margin-bottom:16px}.vp-cmpc.win{border:1px solid var(--line);box-shadow:none}.vp-scroll-cue{display:none}.dm{max-width:1120px}.dm-root{display:inline-block;background:var(--acc);color:#0B2E47;border-radius:12px;padding:14px 22px}.dm-root b{display:block;font-size:clamp(18px,2.2vw,24px);line-height:1.3}.dm-root span{display:block;font-size:14px;margin-top:2px}.dm-stem{width:2px;height:20px;background:var(--acc);margin-left:40px}.dm-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;border-top:2px solid var(--acc)}.dm-col{position:relative;margin-top:16px;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:12px 12px 12px}.dm-col::before{content:"";position:absolute;left:50%;top:-18px;width:2px;height:16px;background:var(--acc)}.dm-col h4{margin:0 0 4px;font-size:18px;color:var(--fg)}.dm-col h4 small{display:block;font-size:12px;font-weight:400;color:var(--mute);margin-top:2px}.dm-col ul{list-style:none;margin:0;padding:0}.dm-b{display:block;margin-top:8px;padding:8px 10px;border:1px solid var(--line);border-left:3px solid var(--acc);border-radius:6px;color:var(--fg);text-decoration:none;background:var(--bg2);cursor:pointer}.dm-b:hover{border-color:var(--acc)}.dm-b b{display:block;font-size:14px;line-height:1.4}.dm-b span{display:block;font-size:12.5px;line-height:1.55;color:var(--mute);margin-top:2px}.dm-note{font-size:13px;color:var(--mute);margin:14px 0 0}@media(max-width:1000px){.dm-cols{grid-template-columns:repeat(2,minmax(0,1fr));border-top:0}.dm-col::before{display:none}.dm-col{margin-top:0}.dm-stem{height:14px}.dm-cols{margin-top:0}}@media(max-width:600px){.dm-cols{grid-template-columns:minmax(0,1fr)}.dm-root{display:block}}.cm-fig{margin:28px 0 0;max-width:760px}.cm-cap{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-bottom:10px}.cm-tag{font-size:12.5px;font-weight:700;color:#0B2E47;background:var(--acc);padding:3px 10px;border-radius:999px}.cm-cap b{font-size:16px;color:var(--fg)}.cm-narrow{display:none}.cm-fig svg{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:10px}.cm-note{font-size:13px;color:var(--mute);margin:8px 0 0;max-width:none}@media(max-width:640px){.cm-wide{display:none}.cm-narrow{display:block}}',
  glossary: {
    "Vibe Coding": "用大白话说出想要的感觉，让 AI 写代码；不对就用中文改到满意。课件三条：沉浸氛围、拥抱指数增长、忘记代码存在。",
    "三层": "做软件时常拆前端（样子）、交互（怎么点）、数据/后端（存什么）。",
    "四步法": "想清楚 → 做出来 → 改到满意 → 存好上线。试音盒课上的主线。",
    "Git": "本地可回退的存档。满意存一档，改坏回上一档。",
    "GitHub": "把存档放到网上的代码仓库。",
    "隔空弹奏": "用摄像头认手，把位置映射到琴键；先从一根手指调起。",
    "CodeBuddy": "腾讯云代码助手。课上在 Vercel 不稳时用来国内部署可分享链接（转写常听成 Workbody）。",
    "DeepSeek Harness": "备选 AI 编程工作台；创造模式适合继续用嘴做产品、装侧边插件。",
    "嵌入式": "传感器 + 主控 + 执行器 + 固件，藏在设备里专干一件事的小系统。",
    "Moji 2": "课件中的课堂小机器人；可语音聊天、接 MCP、装知识库。"
  },

  hero: {
    kicker: "2026-12-06 · 且曼学院 · 第 7 / 9 天",
    title: "感觉说清楚\n产品做出来，上云给别人玩",
    subtitle: "全天一位老师带着走 Vibe Coding：开源改造、键盘试音盒四步法、隔空弹奏、国内部署与手机钢琴；晚上分清软硬件，玩 Moji 2 的 Skill/MCP/酒水知识库与灯光秀。本包未注明主讲姓名，也未收到炼功令——作业以录音口授与课件「方向不限做一个产品」为准，截止待定。",
    stats: [
      { value: "4", unit: "步", label: "试音盒主线", note: "想清楚→做出来→改到满意→存好上线", open: "four-steps" },
      { value: "3", unit: "层", label: "软件拆法", note: "前端 / 交互 / 数据", open: "three-layers" },
      { value: "5", label: "已转写录音", note: "六洲大厦 45–49，约 5 小时 48 分", open: "scope" },
      { value: "待定", label: "作业截止", note: "本包无炼功令；课件写待定", open: "hw-gate" }
    ]
  },

  sections: [
    {
      id: "map",
      title: "第 7 天总思维导图",
      lead: "根据笔记整理，不是课堂上的原图。覆盖上午软件、下午部署与手机端、晚上硬件。",
      blocks: [
        {
          type: "html",
          html: `<div class="dm"><div class="dm-root"><b>第 7 天：Vibe Coding → 能上线的小产品 → 摸硬件</b><span>根据笔记整理 · 录音 45–49</span></div><div class="dm-stem"></div><div class="dm-cols">
<div class="dm-col"><h4>上午<small>录音 45–46</small></h4><ul>
<li><a class="dm-b" href="#vibe"><b>Vibe Coding</b><span>说出感觉，改到满意</span></a></li>
<li><a class="dm-b" href="#three-layers"><b>软件三层</b><span>样子 / 交互 / 数据</span></a></li>
<li><a class="dm-b" href="#four-steps"><b>试音盒四步法</b><span>先音色与弹法</span></a></li>
<li><a class="dm-b" href="#air-play"><b>隔空弹奏</b><span>先一根手指</span></a></li>
</ul></div>
<div class="dm-col"><h4>下午<small>录音 47–48</small></h4><ul>
<li><a class="dm-b" href="#deploy"><b>CodeBuddy 部署</b><span>国内可分享链接</span></a></li>
<li><a class="dm-b" href="#phone-piano"><b>手机钢琴</b><span>触控与布局重想</span></a></li>
<li><a class="dm-b" href="#harness"><b>DeepSeek Harness</b><span>创造模式做插件</span></a></li>
</ul></div>
<div class="dm-col"><h4>晚上<small>录音 49</small></h4><ul>
<li><a class="dm-b" href="#hw"><b>软硬件一体两面</b><span>规则 vs 身体</span></a></li>
<li><a class="dm-b" href="#embed"><b>嵌入式四件套</b><span>ESP32 主控</span></a></li>
<li><a class="dm-b" href="#moji"><b>Moji 2 案例</b><span>MCP · 酒水 · 灯光</span></a></li>
</ul></div>
<div class="dm-col"><h4>作业<small>本包无炼功令</small></h4><ul>
<li><a class="dm-b" href="#homework"><b>做一个产品</b><span>模型·多端·互动</span></a></li>
<li><a class="dm-b" href="#scope"><b>材料范围</b><span>主讲姓名未注明</span></a></li>
</ul></div>
</div><p class="dm-note">口授依据六洲大厦 45–49。聊天记录无炼功令、无主讲名单。转写「Web Coding」按课件作 Vibe Coding。</p></div>`
        }
      ]
    },
    {
      id: "scope",
      title: "材料范围与主讲",
      lead: "本包只有课件照片和五段录音。主讲姓名听不清，不臆造；炼功令未收到。",
      blocks: [
        { type: "callout", tone: "warn", text: "本包材料未注明主讲姓名；未收到班主任炼功令与正式截止时间。作业以录音口授 + 课件「全课总结与作业」能核对到的为准。" },
        { type: "cards", items: [
          { title: "录音", text: "六洲大厦 45–49，约 5 小时 48 分；麦先生只发文件，不是主讲。" },
          { title: "课件", text: "08 四步法·键盘试音盒等；公开 deck 已抓取核对。图 2 与图 3 同页重复。" },
          { title: "聊天记录", text: "639 字：8 张图 + 5 段录音。无炼功令、无主讲名单。" }
        ]}
      ]
    },
    {
      id: "vibe",
      title: "Vibe Coding：感觉驱动",
      lead: "说出你要的感觉 → AI 写 → 不对就用中文改到满意。",
      blocks: [
        { type: "steps", items: [
          { title: "说出感觉", text: "效果、玩法、体验，用大白话。" },
          { title: "AI 写代码", text: "它理解并实现；你先看效果。" },
          { title: "中文怼它改", text: "不对就改口令，直到满意。" }
        ]},
        { type: "quote", text: "关键变成：你能不能把感觉说清楚。", cite: "根据课堂口授整理" },
        { type: "text", markdown: "（补充）公开说法：2025 年 2 月 Andrej Karpathy 提出 vibe coding。课件三条：完全沉浸在氛围里、拥抱指数级增长、忘记代码的存在。" }
      ]
    },
    {
      id: "three-layers",
      title: "软件三层",
      lead: "前端样子、交互怎么点、数据存什么——分开想更稳。",
      blocks: [
        { type: "cards", items: [
          { title: "前端 / 视觉", text: "页面好不好看。", span: 1 },
          { title: "交互", text: "点哪里、流程与逻辑。", span: 1 },
          { title: "数据 / 后端", text: "历史记录等怎么存取。", span: 1 }
        ]},
        { type: "text", markdown: "开源「江湖有拍」：把 GitHub 链接丢给 Codex 改造，先改别人跑通的项目。" }
      ]
    },
    {
      id: "four-steps",
      title: "四步法 · 键盘试音盒 1.0",
      lead: "先定音色和弹法，做出能弹的，再改好看，最后存档上线。",
      blocks: [
        { type: "steps", items: [
          { title: "01 想清楚", text: "数据层音色 + 交互层弹法；一次别超过 3 个功能；可让 AI 反问你。" },
          { title: "02 做出来", text: "两三个方案挑一个马上跑；AI 写错正常，改两三轮是常态。" },
          { title: "03 改到满意", text: "先交互后样子；先出图再决定是否替换；可交 HTML 与 Mac App。" },
          { title: "04 存好上线", text: "Git 存档 → GitHub 上云 → Vercel 或腾讯云发布成网址。" }
        ]},
        { type: "figure", src: "附件/解说漫画/漫画-01-四步法.svg", caption: "解说漫画（根据笔记整理）：四步法。不是老师原话。" },
        { type: "figure", src: "附件/解说漫画/漫画-02-存档上云上线.svg", caption: "解说漫画（根据笔记整理）：存档、上云、上线要分清。" }
      ]
    },
    {
      id: "air-play",
      title: "试音盒 2.0 · 隔空弹奏",
      lead: "摄像头认手。先一根手指；调识别、灵敏度、映射。",
      blocks: [
        { type: "text", markdown: "浏览器授权 → 读视频流 → 认手 → 映射琴键。指 C 响 D 就让 AI 挪映射框。黑白键分区、安全区可减少误触。" },
        { type: "figure", src: "附件/解说漫画/漫画-03-隔空弹奏.svg", caption: "解说漫画（根据笔记整理）：隔空弹奏三件事。" }
      ]
    },
    {
      id: "deploy",
      title: "下午 · 国内部署与手机钢琴",
      lead: "Vercel 不稳就换 CodeBuddy；手机版要重想触控和布局。",
      blocks: [
        { type: "cards", id: "phone-piano", items: [
          { title: "CodeBuddy 部署", text: "项目文件夹路径交给它，允许权限，验链接是否真能弹、键盘与隔空是否通。" },
          { title: "手机钢琴", text: "音色多半不变；交互变触摸，键要够大；可添加到主屏幕。" },
          { title: "DeepSeek Harness", text: "额度不够时的备选；创造模式做侧边插件。先下载试用再装侧栏。" }
        ]},
        { type: "callout", tone: "info", text: "转写里的 Workbody / Deepstick，正文已按公开产品名写作 CodeBuddy / DeepSeek Harness，并加了补充说明。" }
      ]
    },
    {
      id: "hw",
      title: "晚上 · 软硬件与 Moji 2",
      lead: "软件是魂，硬件是身；嵌入式四件套；Skill / MCP / 知识库 / 灯光秀。",
      blocks: [
        { type: "compare", left: { title: "软件", text: "代码与规则，摸不着；改代码。" }, right: { title: "硬件", text: "电路零件，摸得着；改物理条件。" } },
        { type: "figure", id: "embed", src: "附件/解说漫画/漫画-04-嵌入式四件套.svg", caption: "解说漫画（根据笔记整理）：传感器、ESP32、执行器、固件。" },
        { type: "figure", id: "moji", src: "附件/解说漫画/漫画-05-机器人接技能.svg", caption: "解说漫画（根据笔记整理）：Skill、MCP、酒水库、灯光秀。密钥勿外传。" },
        { type: "text", markdown: "配网优先手机热点或 2.4GHz Wi-Fi。Skill 与知识库 TXT 要分开，别把操控 Skill 上传成知识库。" }
      ]
    },
    {
      id: "homework",
      title: "作业",
      lead: "本包未收到炼功令。以下为录音口头 + 课件可核对内容。",
      blocks: [
        { type: "callout", tone: "warn", text: "正式飞书入口与截止时间本包没有，不编造。课件截止写「待定」。" },
        { type: "cards", items: [
          { num: "01", title: "做一个产品", text: "方向不限；放到云上别人能打开。" },
          { num: "02", title: "三点怎么评", text: "模型能不能调用；能不能多端；能不能互动。" },
          { num: "03", title: "交什么", text: "一个链接 + 一张作品卡（名+思路）。" },
          { num: "04", title: "口头加码", text: "今晚把今天作品再优化；额度不够可试 Harness。" }
        ]}
      ]
    },
    {
      id: "tools",
      title: "工具与网站",
      blocks: [
        { type: "table", headers: ["名称", "干什么"], rows: [
          ["Codex", "主编程助手"],
          ["Vercel / CodeBuddy", "发布可分享链接"],
          ["Git / GitHub", "存档与云仓库"],
          ["DeepSeek Harness", "备选工作台与插件"],
          ["Moji 2 + 小程序", "课堂硬件"],
          ["公开课件 deck", "ruanyingjian-kaifa-kejian.vercel.app/deck.html"]
        ]}
      ]
    },
    {
      id: "uncertain",
      title: "听不清与排除",
      blocks: [
        { type: "text", markdown: "- 主讲姓名不臆造。\\n- 且慢→且曼；Web Coding→Vibe Coding。\\n- 等待段与 Cursor API 循环不入正文。\\n- 同学真名、通话弹窗、密钥不写。\\n- 开源大号机器人 URL 本包聊天记录未收录。" }
      ]
    }
  ]
};
