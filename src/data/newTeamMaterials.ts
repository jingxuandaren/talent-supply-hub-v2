import babyCover from '../assets/team-baby-cover.png';
import familyCover from '../assets/team-family-cover.png';
import ingredientsCover from '../assets/team-ingredients-cover.jpg';
import shortLiveCover from '../assets/team-short-live-cover.png';
import wardrobeCover from '../assets/team-wardrobe-cover.png';

// 概要来自对应飞书文档项目总览，封面通过文档 cover 资源下载。
// wideCover 标记宽高比过大的横幅封面：渲染时改用完整含入 + 同图模糊底衬，避免文字被裁切。
// 排序说明：两张 wideCover 卡（衣橱有答案、优质成分研究院）相邻放置在偶数位，
// 桌面双列栅格下自然落在同一行，且封面容器等高，保证横幅视觉统一。
export const NEW_TEAM_MATERIALS = [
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
];
