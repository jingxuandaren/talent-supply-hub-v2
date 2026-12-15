import babyCover from '../assets/team-baby-cover.png';
import educationCover from '../assets/team-education-cover.jpg';
import familyCover from '../assets/team-family-cover.png';
import ingredientsCover from '../assets/team-ingredients-cover.jpg';
import instoreCover from '../assets/team-instore-cover.png';
import interviewCover from '../assets/team-interview-cover.png';
import parameterCover from '../assets/team-parameter-cover.png';
import shortLiveCover from '../assets/team-short-live-cover.png';
import techCover from '../assets/team-tech-cover.png';
import travelCover from '../assets/team-travel-cover-2026.png';
import wardrobeCover from '../assets/team-wardrobe-cover.png';
import worldCover from '../assets/team-world-cover.png';

// 概要来自对应飞书文档项目总览，封面通过文档 cover 资源下载。
// wideCover 标记宽高比过大或带文字的横幅封面：渲染时按原图比例自适应高度、完整含入，避免文字被裁切。
// 排序说明：wideCover 卡两两相邻放置，桌面双列栅格下自然落在同一行——
// 第一行为优质参数研究院 × 世界有点意思全球视野知识达人团，其后旅行科普 × 乐活育才同样相邻同排。
export const NEW_TEAM_MATERIALS = [
  {
    // 单独占一行的通栏卡片（fullWidth），放在达人团供给标题下方首位。
    name: '2026巨量星图「深度访谈达人团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/La6swd9tgioWn6kL02Kc0NIpnvc',
    formUrl:
      'https://bytedance.larkoffice.com/share/base/form/shrcnJxAs3ryRB7rINcaLwxwc8o',
    coverImage: interviewCover,
    coverAlt:
      '深度访谈达人团真实文档封面：巨量星图 5:1 手绘横幅，主标题「深度访谈达人团」与副标「让品牌被理解，让信任有来由」，右侧呈现人物成长（情感连接）、商业洞察（商业认知）、垂类专家（专业信任）三类访谈场景插画',
    wideCover: true,
    fullWidth: true,
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '核心定位：聊透真实问题，让品牌被理解、让信任有依据，围绕情感连接、商业认知、专业信任三类品牌需求，整合人物成长、商业洞察、垂类专家 3 类访谈达人（总资源超 400 位），提供 6 种内容玩法，可单团或组合合作',
        '节点与行业：覆盖双旦／跨年、CNY／年货节、38 三大营销节点，适配美妆日化、食饮健康、母婴、教育、金融行业，承接深度人物对谈、生活文化漫谈、商业人物对谈、品牌故事访谈、健康顾虑答疑、成分与标准深访 6 种玩法',
        '合作与报名：支持星图指派任务及短直任务下单，先填写《深度访谈达人团商机进展提报表》再到星图官网达人团下单；精选达人报名制要求指派一口价预算 100 万以上锁单，激励为赠款后置返还及流量激励',
      ],
    },
  },
  {
    name: '2026巨量星图「优质参数研究院」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/KoiMwfY7ciKmdZkv7xUcM8OGn9b',
    formUrl:
      'https://bytedance.larkoffice.com/share/base/form/shrcnJxAs3ryRB7rINcaLwxwc8o',
    coverImage: parameterCover,
    coverAlt:
      '优质参数研究院真实文档封面：数码与家电四类达人供给的超宽横幅主视觉',
    wideCover: true,
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '核心定位：让专业技术看得懂，让产品价值看得见，围绕 3C 数码及家电真实营销任务整合数码专家、家电专家、科技创意与口碑众测四类达人',
        '覆盖行业与场景：手机及 3C 数码、大家电、清洁电器、厨电、智能家居，适配新品上市、技术升级、产品力验证、理性选购、创意种草与长尾口碑',
        '合作与报名：支持指派一口价、星选种草团及招募任务等合作形式，可通过「优质参数研究院」商机提报表直接报名',
      ],
    },
  },
  {
    name: '2026巨量星图「世界有点意思」全球视野知识达人团',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/GpDJwPlAAiGHrSkMZNicZUlpnpg',
    // 报名表为飞书电子表格（wiki 包装），文档明确内部权限、不对外公开，仅销售可申请权限后填写。
    // 保留真实 wiki 入口并在按钮文案标注权限，不虚构公开表单。
    formUrl:
      'https://bytedance.larkoffice.com/wiki/EPEPwOZaGim8CNkM0G9cbLX4njc',
    formLabel: '报名申请（内部权限 · 销售可申请）',
    coverImage: worldCover,
    coverAlt:
      '世界有点意思全球视野知识达人团真实文档封面：地球与全球地标建筑的超宽横幅主视觉',
    // 真实 docx cover 为 5:1 带文字超宽横幅：按原图比例完整含入（contain），不裁切文字。
    wideCover: true,
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '核心定位：把宏观议题讲成日常语言，用「这件事跟我有什么关系」重新解读全球市场、产业出海与技术换代，让品牌理念及产品自然植入',
        '合作形式：单条定制 / 深度栏目共创（4—8 集），达人单价预估 1W~15W，适配汽车、手机数码、家居、家电、食品饮料、美妆个护、金融等行业',
        '激励亮点：主推达人团单条视频最高 30 万 VV 流量激励；报名表内部权限不对外，销售可申请权限后填写',
      ],
    },
  },
  {
    name: '2026巨量星图「实测有据 · 泛进店精选达人团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/docx/QoPIdrk1Uo6Bilx3k9vcUQuhnBb',
    formUrl:
      'https://bytedance.larkoffice.com/wiki/WKAZw5n4niYPvJkVGo1cGTnUnTe',
    formLabel: '客户报名（仅对直客）',
    coverImage: instoreCover,
    coverAlt:
      '实测有据 · 泛进店精选达人团真实文档封面：真实体验测评团与深度测评团的横幅主视觉',
    wideCover: true,
    docSummary: {
      subtitle: '已发布资料：活动方案',
      bullets: [
        '核心定位：把购买顾虑测清楚，给用户一个进店看的理由，以真实体验测评团与深度测评团围绕购买前的真实疑问解决带动泛进店',
        '适配行业与时间：覆盖新锐美妆、服饰、母婴宠物、食品、日化洗护、家居、家电、手机数码，活动时间为 2026.12.8—2026.12.31',
        '合作与报名：采用星图抖音短视频合作，不要求达人开播；报名入口由对接直客提交，审核开白后生效',
      ],
    },
  },
  {
    name: '2026巨量星图达人团「真实家庭实验」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/U5XYwjFL3iplAlkLh8qcvUREnlg',
    formUrl:
      'https://bytedance.larkoffice.com/share/base/form/shrcnJxAs3ryRB7rINcaLwxwc8o',
    coverImage: familyCover,
    coverAlt: '真实家庭实验达人团真实文档封面：三类达人团，实现种草闭环',
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '营销周期：Y26-Q4；适配家电、家居、日化，方向为口碑种草、节庆种草、选购转化',
        '三类达人团：家庭好物种草团、家庭共用验收团、家庭回购清单团，覆盖家场景种草、多人共用验证与用后回购推荐',
        '合作方式：星图直充合作，支持招募 / 指派任务、星选种草通及短直任务，可单团合作或按营销目标组合',
      ],
    },
  },
  {
    name: '2026巨量星图「旅行科普」达人团',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/Zk8awWtqeiOh2JkGRN3cU1NZnyZ',
    coverImage: travelCover,
    coverAlt:
      '旅行科普达人团真实文档封面：2026 巨量星图横幅（看懂目的地，做对出行决策）旅行探索主视觉',
    wideCover: true,
    // 新封面原图为 807×111（≈7.27:1），需要放宽比例避免 16/3 裁切到标题文字。
    wideCoverAspectRatio: 269 / 37,
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '核心定位：围绕「看懂目的地、做对出行决策」，聚合兼具实地探索与知识讲解能力的达人，形成知识讲解、场景体验到出行攻略的完整链路',
        '四大方向：目的地深度解读、出行决策与攻略、装备产品极限场景实测、特色人群出行科普，覆盖文旅、交通出行、户外装备、汽车、影像数码与食品饮料',
        '合作方式：支持巨量星图指派任务及短直任务下单，配套报名制 100 / 300 / 600 万三档锁单与普惠制流量激励',
      ],
    },
  },
  {
    name: '2026巨量星图教育行业「乐活育才达人团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/XHEFwmVz6iecN3k6pdvceRWHn3g',
    formUrl:
      'https://bytedance.larkoffice.com/share/base/form/shrcnJxAs3ryRB7rINcaLwxwc8o',
    coverImage: educationCover,
    coverAlt:
      '乐活育才达人团真实文档封面：家庭教育、成人教育、升学规划三大决策场景',
    wideCover: true,
    wideCoverAspectRatio: 16 / 3,
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '核心定位：聚合具备真实育儿经验、学习实证与教育硬件测评能力的达人，覆盖家庭教育、成人教育、升学规划三大决策场景',
        '人群供给：多娃家庭、随心富养妈妈、精英教育家长、反卷育儿家庭、求学考证选手、升学考试专家、硬核测评团 7 类人群包，适配电子教育、图书、成教等教育赛道',
        '营销与合作：Y26-Q4 承接寒假备考与新年学习规划，支持报名制三档锁单与普惠制激励，可单团合作或跨团组合',
      ],
    },
  },
  {
    name: '2026巨量星图美妆行业「优质成分研究院」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/Zc2Iwm3LCi7V26klHmscqRmBn4e',
    coverImage: ingredientsCover,
    coverAlt: '优质成分研究院达人团真实文档封面',
    wideCover: true,
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '核心定位：聚合成分解析、功效观察与理性表达的美妆达人，以科学护肤建立产品信任',
        '四大方向：成分溯源、专业解析、长周期功效观测、肤质适配判断',
        '覆盖行业：功效护肤、彩妆、防晒、个护洗护，面向成分党、功效护肤用户及敏感肌等人群',
      ],
    },
  },
  {
    name: '2026巨量星图服饰行业「衣橱有答案」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/PT8Ew7qe8ip92LkjJY5cZWqln3e',
    formUrl:
      'https://bytedance.larkoffice.com/share/base/form/shrcnJxAs3ryRB7rINcaLwxwc8o',
    coverImage: wardrobeCover,
    coverAlt:
      '衣橱有答案达人团真实文档封面：穿搭示范与真实体验，提供服饰选购参考',
    wideCover: true,
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '两大类共 11 个子团：服饰种草 / 测评团 7 个 + 服饰创意营销团 4 个，按穿搭、试穿、测评与创意表达组织达人',
        '四大营销价值：新品推广、场景种草、卖点沟通、品牌传播',
        '合作方式：支持巨量星图指派任务及短直任务下单，配套报名制与普惠制两类激励政策',
      ],
    },
  },
  {
    name: '2026巨量星图「种收有道 · 短直达人团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/U5Vuw7A77iFdLfkxXpecRz4VnEb',
    coverImage: shortLiveCover,
    coverAlt: '种收有道 · 短直达人团真实文档封面',
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '核心链路：短视频种草 + 直播承接 + 内容复投，形成从被看见到被购买的内容阵地',
        '覆盖行业：美妆、食品、母婴、3C、家居、运动、宠物等多行业达人供给',
        '适配目标：新品上市、爆品放量、货架促销与长效经营，支持声量包、转化包及全链路包',
      ],
    },
  },
  {
    name: '2026巨量星图服饰行业「婴童权威种草」达人团',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/PTmzw2fRdiMcNJkjCXBcmoKDnfh',
    coverImage: babyCover,
    coverAlt: '婴宠权威种草真实文档封面：专业解读、真实体验、放心选择',
    docSummary: {
      subtitle: '已发布资料：项目总览（正文覆盖母婴及宠物）',
      bullets: [
        '核心定位：专业背景与真实育儿、养宠经验结合，建立权威可信赖的种草内容',
        '核心人群：0—12岁婴童家庭决策人及猫狗家庭喂养决策人，覆盖婴童食品、洗护、用品、服饰及宠物食品等',
        '营销与合作：Y26-Q4，支持口碑种草、节庆种草、选购与复购转化；星图直充合作20万元起',
      ],
    },
  },
  {
    // 追加在已发布组尾部：不扰动既有首行（优质参数研究院 × 世界有点意思）与旅行科普 × 乐活育才等配对排序。
    name: '2026巨量星图「懂科技的朋友」科技新知精选达人团',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/FN6twy4CXiHAZjkh549c9gfvnYe',
    // 文档内「一键报名」指向《26年Q4精选达人合作企划-客户报名表（仅对直客）》，权限仅对直客开放。
    formUrl:
      'https://bytedance.larkoffice.com/wiki/WKAZw5n4niYPvJkVGo1cGTnUnTe',
    formLabel: '客户报名（仅对直客）',
    coverImage: techCover,
    coverAlt:
      '懂科技的朋友科技新知精选达人团真实文档封面：蓝色科技空间超宽横幅，呈现前沿科技深度解读、优质内容精准触达、达人矩阵共创价值',
    // 真实 docx cover 为 3434×686（≈5:1）带标题文字横幅，按原图比例 contain 完整含入，不裁切文字。
    wideCover: true,
    docSummary: {
      subtitle: '已发布资料：合作方案（对外版）',
      bullets: [
        '核心定位：把前沿科技讲成用户看得懂、愿意转、能种草的日常内容，围绕手机数码、智能家电、AI 应用、汽车、机器人与前沿硬科技，联动硬核测评、真实体验、创意应用、前沿科普四类达人形成内容矩阵',
        '活动周期与行业：2026年12月1日—2027年1月31日，适配手机数码、智能家电、AI 应用、汽车等行业，可按新品发布、节点大促、行业展会与 AI 热点分阶段排布达人',
        '合作与报名：支持单条定制、场景植入、深度栏目共创及线下探展与发布会合作，设 200w／100w／50w 三档星图直充席位且需 100% 采买刊例内达人；一键报名仅对直客，锁单须经星图 IP 线上 OA 审批通过',
      ],
    },
  },
];
