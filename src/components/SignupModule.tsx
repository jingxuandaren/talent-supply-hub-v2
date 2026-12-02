import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  ClipboardList,
  FileText,
  Mail,
  Megaphone,
  QrCode,
} from 'lucide-react';
import signupQr from '../assets/signup-qr.png';

// 全部文案与入口均来自飞书文档《【精选达人+8大SKU】优秀案例征集》
// https://bytedance.larkoffice.com/wiki/FmZBwxZfyi3MPqkXryec4YAdnJb
const DOC_URL =
  'https://bytedance.larkoffice.com/wiki/FmZBwxZfyi3MPqkXryec4YAdnJb';
const FORM_URL =
  'https://bytedance.larkoffice.com/share/base/form/shrcnKuwvmU08B8SDmgre7aTjob';
const CASE_CHANNELS = [
  {
    label: '共擎 ARPC 案例参考',
    url: 'https://mp.weixin.qq.com/s/5_EbMF5vT9sH6bGa0x7gWA',
  },
  {
    label: '巨量星图营销观察案例参考',
    url: 'https://mp.weixin.qq.com/s/7bY1OBwy_8z_pc9FRwBLKg',
  },
];
const AUTH_MAILTO = 'mailto:chengshiyue.19951003@bytedance.com';
const CC_MAILS = [
  'zhanghuihui.sue@bytedance.com',
  'liluliang@bytedance.com',
  'zhengwenqi.0615@bytedance.com',
  'liuyan.yyy@bytedance.com',
  'gaodeyu.6@bytedance.com',
  'zhangjuncheng.1002@bytedance.com',
  'wuyou.123@jiyunhudong.com',
];

const KEY_POINTS = [
  '行业与品牌背景：所属行业、品牌阶段、营销目标与关键挑战',
  '精选达人画像：内容领域、粉丝画像、行业标签与核心优势',
  '达人内容与执行：如何通过内容、直播或产品组合完成表达与承接',
  '品牌收益与数据效果：曝光、互动、完播、搜索、进店、转化、ROI 等结果及口径',
  '行业价值与复用经验：对同类品牌、产品或营销场景的参考意义',
  '授权素材：图片、视频截图、达人 / 艺人肖像与品牌露出范围',
];

export function SignupModule() {
  return (
    <section
      id="module-content"
      className="content-section enter signup-module"
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">CASE SUBMISSION · 案例征集</span>
          <h2>精选达人案例报名</h2>
          <p>
            面向客户、MCN 机构、达人与代理商征集「精选达人」优秀合作案例及 8 大
            SKU 案例，一次提报，多场景传播。
          </p>
        </div>
        <a
          className="signup-doc-btn"
          href={DOC_URL}
          target="_blank"
          rel="noreferrer"
        >
          查看征集原文 <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="signup-hero">
        <div className="signup-hero-copy">
          <span className="signup-tag">
            <Megaphone size={14} /> 征集进行中
          </span>
          <h3>【精选达人 + 8 大 SKU】优秀案例征集</h3>
          <p className="signup-meta">
            PR 日期：2026 年 11 月 9 日 · PR 编码：2026110939777
          </p>
          <p className="signup-scope">
            案例需重点呈现精选达人为品牌带来的业务收益与数据效果，并结合行业特点提炼可传播、可复用的营销价值。入选案例将有机会获得公众号、案例合辑、行业活动、客户沟通材料等市场宣发与曝光资源。
          </p>
          <p className="signup-slogan">
            聚焦精选达人，讲清品牌收益。一次提报，多场景传播。
          </p>
          <a
            className="signup-form-btn"
            href={FORM_URL}
            target="_blank"
            rel="noreferrer"
          >
            打开报名表单（飞书多维表格） <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="signup-hero-qr">
          <img
            src={signupQr}
            alt="【精选作者】优秀案例征集飞书多维表格报名二维码"
          />
          <div className="signup-qr-caption">
            <QrCode size={14} />
            <span>扫码或长按识别二维码提报</span>
          </div>
        </div>
      </div>

      <div className="signup-grid">
        <article className="signup-card">
          <header>
            <ClipboardList size={18} />
            <h4>提报方向</h4>
          </header>
          <ul>
            <li>
              <b>精选作者合作案例</b>
              ：客户、MCN、达人、代理商任何身份均可提报，主线落在“这位精选达人为什么值得被品牌选择”。
            </li>
            <li>
              <b>P0 征集 · SKU 赛道</b>
              ：围绕「行业 / 客户 × 具体 SKU ×
              效果对比」，按前期筛选下单、中期内容制作调优、后期广告投放复盘的全流程呈现差异化做工与核心效果。
            </li>
          </ul>
        </article>

        <article className="signup-card">
          <header>
            <BadgeCheck size={18} />
            <h4>提报重点（建议包含 6 项）</h4>
          </header>
          <ol>
            {KEY_POINTS.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </article>

        <article className="signup-card">
          <header>
            <FileText size={18} />
            <h4>提交材料要求</h4>
          </header>
          <ul>
            <li>材料形式：务必为 PPT 版本的 1 页（onepage）材料。</li>
            <li>字体统一使用「抖音美好体」，模板与字体可在征集原文中下载。</li>
            <li>涉及敏感数据时，可在保证表达清晰的前提下做脱敏处理。</li>
            <li>
              避免只放内容截图或单点播放量，避免写成机构 / 代理商能力介绍。
            </li>
          </ul>
        </article>

        <article className="signup-card">
          <header>
            <Award size={18} />
            <h4>入选权益</h4>
          </header>
          <ul>
            <li>优先进入市场宣传、行业沟通与客户材料的内容池。</li>
            <li>有机会在「共擎 ARPC」「巨量星图营销观察」等公众号发布。</li>
            <li>
              结合适配度、授权范围与传播节奏，安排案例合辑、行业活动等多形式露出。
            </li>
          </ul>
          <div className="signup-channels">
            {CASE_CHANNELS.map(channel => (
              <a
                key={channel.url}
                href={channel.url}
                target="_blank"
                rel="noreferrer"
              >
                {channel.label} <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </article>

        <article className="signup-card">
          <header>
            <ClipboardList size={18} />
            <h4>采纳原则</h4>
          </header>
          <ul>
            <li>
              并非所有提报都能入选，将基于创新性、数据表现与可复用性综合评审。
            </li>
            <li>
              采纳数量有限；未入选案例资料将存入观察库，后续其他合作机会优先考虑。
            </li>
          </ul>
        </article>

        <article className="signup-card">
          <header>
            <Mail size={18} />
            <h4>案例授权（提报后必做）</h4>
          </header>
          <p className="signup-auth-intro">
            提报后需发邮件确认合作信息、数据案例、艺人信息及肖像授权，可供「共擎
            ARPC」及「巨量星图营销观察」公众号发布使用。
          </p>
          <a className="signup-mail" href={AUTH_MAILTO}>
            收件人：chengshiyue.19951003@bytedance.com
          </a>
          <p className="signup-cc">抄送：{CC_MAILS.join('、')}</p>
        </article>
      </div>

      <p className="signup-source">
        内容与报名入口来源：
        <a href={DOC_URL} target="_blank" rel="noreferrer">
          飞书文档《【精选达人+8大SKU】优秀案例征集》
          <ArrowUpRight size={12} />
        </a>
      </p>
    </section>
  );
}
