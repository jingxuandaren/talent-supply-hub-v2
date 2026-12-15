import { NEW_TEAM_MATERIALS } from '@/data/newTeamMaterials';
import { ArrowUpRight, BookOpen, UsersRound } from 'lucide-react';
import autoTeamHero from '../assets/team-auto-cover.png';
import teamEntryGuideImage from '../assets/team-entry-guide.png';
import goodsDecisionTeamHero from '../assets/team-goods-decision-cover.png';
import lifeDramaTeamHero from '../assets/team-life-drama-cover.png';
import newYearTeamHero from '../assets/team-newyear-cover.png';
import potentialTeamHero from '../assets/team-potential-cover.png';
import teamUsageGuideImage from '../assets/team-usage-guide.png';

type TeamSpec = {
  name: string;
  statusLabel: string;
  docUrl?: string;
  formUrl?: string;
  // 报名入口自定义文案：用于标注内部权限等真实限制（默认「提报报名」）。
  formLabel?: string;
  coverImage?: string;
  coverAlt?: string;
  // 超宽横幅（宽高比约 6:1 及以上）：完整含入图片，同图模糊放大做底衬，杜绝文字裁切。
  wideCover?: boolean;
  // 宽封面等高填满：为同一行的宽卡指定统一的封面容器宽高比（aspect-ratio），
  // 配对封面图本身处理为相同比例后 cover 填满，等高且无留白（例：旅行科普 × 乐活育才）。
  wideCoverAspectRatio?: number;
  // 通栏卡片：单独占一整行（span 12），不参与双列配对。
  fullWidth?: boolean;
  docSummary?: {
    subtitle: string;
    bullets: string[];
  };
};

const TEAMS: TeamSpec[] = [
  {
    name: '2026巨量星图「人生百态剧情团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/IfzPwJ97UimaNkklxrlcxpxUn7d',
    coverImage: lifeDramaTeamHero,
    coverAlt: '2026巨量星图「人生百态剧情团」蓝色舞台主题封面',
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '营销目标：围绕大曝光、强种草、深转化，承接新品造势、场景种草和节点转化',
        '达人供给：汇聚真人演绎、AIGC 创意、生活叙事与好物推荐达人，候选池 2700+',
        '合作方式：曝光优先植入视频，场景种草优先定制视频，购买承接短直联动',
      ],
    },
  },
  {
    name: '2026巨量星图「年度好物决策团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/Lf02weC5fiUeQ9kPZabc7wl9nDb',
    coverImage: goodsDecisionTeamHero,
    coverAlt: '2026巨量星图「年度好物决策团」四大特色子团主题封面',
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '营销节点：双十二、双旦跨年、CNY 年货节，聚焦年末至 2027 年初消费决策',
        '覆盖行业：美妆、3C 及电器、食品饮料、日化、家居建材',
        '内容供给：4 大特色子团 × 8 类内容玩法，支持一口价与短直联动',
      ],
    },
  },
  {
    name: '2026巨量星图「驭见星途·汽车达人团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/QsFuwyUM0ir9pykeJ8FcN5Vrnje',
    coverImage: autoTeamHero,
    coverAlt:
      '2026巨量星图「驭见星途·汽车达人团」飞书文档封面图：汽车达人团主视觉',
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '达人结构：专业汽车 / 女性视角 / 生活方式三类核心达人',
        '适配方向：新能源 / 燃油车 / 豪华车，并延展至旅行露营、宠物、亲子等生活方式场景',
        '合作价值：场景化内容定制 + 品效指标闭环，覆盖购车决策到生活表达',
      ],
    },
  },
  {
    name: '2026巨量星图「潜力宝藏达人团」',
    statusLabel: 'NEW',
    docUrl:
      'https://bytedance.larkoffice.com/wiki/VLNBwKSyRioS6gkulvxca0ORn9g?from=from_copylink',
    coverImage: potentialTeamHero,
    coverAlt:
      '2026巨量星图「潜力宝藏达人团」飞书文档头图：潜力宝藏达人团主视觉',
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '营销周期：Y26-Q4',
        '营销方向：口碑种草 / 节庆种草 / 选购转化 / 复购转化',
        '合作方式：星图直充合作，最低合作金额 20 万起（文档原文）',
      ],
    },
  },
  {
    name: '2026巨量星图「新年焕新达人团」',
    statusLabel: 'NEW',
    docUrl: 'https://bytedance.larkoffice.com/wiki/YWIBw2B1PiujDFkjE7mc3gIgnYf',
    coverImage: newYearTeamHero,
    coverAlt:
      '2026巨量星图「新年焕新达人团」飞书文档封面图：新年焕新达人团主视觉',
    docSummary: {
      subtitle: '已发布资料：项目总览',
      bullets: [
        '营销节点：2026年12月–2027年2月（双旦 & CNY）',
        '六大方向：家庭焕新 / 悦己焕新 / 礼赠焕新 / 专业测评 / 生活实测 / 采购清单',
        '合作链路：创造需求 → 辅助决策 → 承接购买',
      ],
    },
  },
  { name: '2026巨量星图「优质参数研究院」', statusLabel: '敬请期待' },
  { name: '2026巨量星图「种收有道·短直达人团」', statusLabel: '敬请期待' },
  { name: '2026巨量星图「旅行科普」达人团', statusLabel: '敬请期待' },
  {
    name: '2026巨量星图服饰行业「婴童权威种草」达人团',
    statusLabel: '敬请期待',
  },
  { name: '2026巨量星图美妆行业「优质成分研究院」', statusLabel: '敬请期待' },
];

const normalizeTeamName = (name: string) => name.replace(/\s/g, '');
const publishedNames = new Set(
  NEW_TEAM_MATERIALS.map(team => normalizeTeamName(team.name)),
);
const DISPLAY_TEAMS: TeamSpec[] = [
  ...NEW_TEAM_MATERIALS,
  ...TEAMS.filter(team => !publishedNames.has(normalizeTeamName(team.name))),
];

const TEAM_HANDBOOK_URL =
  'https://bytedance.larkoffice.com/docx/IclUdJa81oZM3Fx9fpecWYn0nMe?from=from_copylink';

export function TeamModule() {
  return (
    <section id="module-content" className="content-section enter team-module">
      <div className="section-heading">
        <div>
          <span className="eyebrow">MODULE · 04</span>
          <h2>产品功能入口及使用指引</h2>
        </div>
      </div>

      <div className="team-guide" aria-label="精选达人团功能入口与使用指引">
        <div className="team-guide-col">
          <h3>功能入口</h3>
          <p>
            登录
            <a href="https://www.xingtu.cn/" target="_blank" rel="noreferrer">
              巨量星图平台
            </a>
            ，从「找活动」进入「精选达人团」，从顶部导航「找活动」进入「精选达人团」。
            上线首日，客户首次登录会看到「精选达人团全新上线」的引导气泡，可直接点击进入。
          </p>
          <img
            className="team-guide-image"
            src={teamEntryGuideImage}
            alt="精选达人团全新上线引导气泡"
          />
        </div>

        <div className="team-guide-col">
          <h3>使用指引</h3>
          <img
            className="team-guide-image"
            src={teamUsageGuideImage}
            alt="精选达人团使用指引"
          />
        </div>
      </div>

      <a
        className="team-handbook-tag"
        href={TEAM_HANDBOOK_URL}
        target="_blank"
        rel="noreferrer"
      >
        点击进入-【巨量星图】精选达人团产品手册（对外版）{' '}
        <ArrowUpRight size={14} />
      </a>

      <div className="team-grid-heading">
        <h2>达人团供给</h2>
      </div>

      <div className="team-grid">
        {DISPLAY_TEAMS.map(team => {
          const fixedWideCover =
            team.wideCover && typeof team.wideCoverAspectRatio === 'number';

          return (
            <article
              key={team.name}
              className={
                team.fullWidth
                  ? 'team-card team-card-full-width'
                  : team.wideCover
                    ? fixedWideCover
                      ? 'team-card team-card-wide-pair team-card-wide-pair-fixed'
                      : 'team-card team-card-wide-pair'
                    : 'team-card'
              }
            >
              <header className="team-card-head">
                <div className="team-card-title">
                  <UsersRound size={18} />
                  <strong>{team.name}</strong>
                </div>
                <span
                  className={
                    team.statusLabel === 'NEW'
                      ? 'team-status team-status-new'
                      : 'team-status'
                  }
                >
                  {team.statusLabel}
                </span>
              </header>

              <figure
                className={
                  team.coverImage
                    ? team.wideCover
                      ? 'team-cover team-cover-wide'
                      : 'team-cover'
                    : 'team-cover team-cover-empty'
                }
                style={
                  fixedWideCover
                    ? ({
                        ['--team-wide-cover-aspect' as any]: String(
                          team.wideCoverAspectRatio,
                        ),
                      } as any)
                    : undefined
                }
              >
                {team.coverImage ? (
                  <>
                    {team.wideCover ? (
                      <img
                        className="team-cover-fill"
                        src={team.coverImage}
                        alt=""
                        aria-hidden="true"
                      />
                    ) : null}
                    <img
                      className={team.wideCover ? 'team-cover-main' : undefined}
                      src={team.coverImage}
                      alt={team.coverAlt ?? team.name}
                    />
                  </>
                ) : (
                  <div className="team-cover-placeholder">资料整理中</div>
                )}
              </figure>

              {team.docSummary ? (
                <div className="team-doc">
                  <div className="team-doc-title">
                    <BookOpen size={14} />
                    <span>{team.docSummary.subtitle}</span>
                  </div>
                  <ul>
                    {team.docSummary.bullets.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="team-desc">待上线……</p>
              )}

              {team.docUrl || team.formUrl ? (
                <div className="team-link-row">
                  {team.docUrl ? (
                    <a
                      className="team-link"
                      href={team.docUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      查看文档 <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                  {team.formUrl ? (
                    <a
                      className="team-link team-link-form"
                      href={team.formUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {team.formLabel ?? '提报报名'} <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
