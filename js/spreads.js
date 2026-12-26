// Popular Ziwei Dou Shu Card Spreads (紫微星卡热门牌阵)
window.ZIWEI_SPREADS = [
  // ===== 三张主打 =====
  {
    id: 'zw-three-core',
    name: '经典三张星阵',
    subtitle: '本心 · 课题 · 走向',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['经典必抽', '自我觉察', '高频'],
    description: '最简洁直观的紫微星卡三张阵，快速读懂此刻驱动你的核心星曜能量、面对的现实课题与演变方向。',
    sampleQuestions: ['我最近最该聚焦的课题是什么？', '这件事接下来的整体走势？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '本心能量', short: '本心', hint: '当下主导你心态与处事方式的星曜气质。' },
      { index: 1, label: '核心课题', short: '课题', hint: '此刻真正需要你直面、调和或突破的焦点。' },
      { index: 2, label: '近期走向', short: '走向', hint: '顺势推进后最容易呈现的阶段状态。' }
    ]
  },
  {
    id: 'zw-three-timeline',
    name: '时间流三张',
    subtitle: '过去 · 现在 · 未来',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['通用趋势', '时间脉络'],
    description: '借助星曜特质梳理一段事情的因果演变：从过往铺垫到当下核心，再看到近期转折。',
    sampleQuestions: ['这个规划接下来会如何发展？', '这段时期的运势脉络如何？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '过去', short: '过去', hint: '已经发生并产生余波的旧星曜影响。' },
      { index: 1, label: '现在', short: '现在', hint: '此时此刻正活跃的主导力量。' },
      { index: 2, label: '未来', short: '未来', hint: '短期内最容易显现的发展趋势。' }
    ]
  },
  {
    id: 'zw-three-advice',
    name: '现状 · 建议 · 结果',
    subtitle: '实操决策三张',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['决策参考', '职场学业'],
    description: '不知道下一步怎么走时最适合的三张阵，分别对应现实局势、星曜行动指引与阶段落点。',
    sampleQuestions: ['面对这次选择我该怎么应对？', '工作上怎样发力最顺手？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '当前局势', short: '现状', hint: '客观所处的氛围与资源状况。' },
      { index: 1, label: '星曜建议', short: '建议', hint: '最适合借力的处事策略与心态调整。' },
      { index: 2, label: '阶段结果', short: '结果', hint: '结合建议行动后较可能到达的状态。' }
    ]
  },
  {
    id: 'zw-three-love',
    name: '情感三张阵',
    subtitle: '你 · 关系 · 对方',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['感情互动', '人际关系'],
    description: '用紫微星象的互动视角看清关系双方各自的气质与需求，以及彼此碰撞后的相处焦点。',
    sampleQuestions: ['我和TA近期关系会如何互动？', '这段相处里我们最该留意什么？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '你的状态', short: '你', hint: '你在这段关系里释放出来的能量与期待。' },
      { index: 1, label: '关系焦点', short: '关系', hint: '当下牵动两人互动节奏的核心主题。' },
      { index: 2, label: '对方状态', short: '对方', hint: '对方展现出来的态度、顾虑或处事风格。' }
    ]
  },
  {
    id: 'zw-three-transform',
    name: '破局三角阵',
    subtitle: '主题 · 阻碍 · 转化',
    category: 'three',
    categoryLabel: '三张主打',
    featured: false,
    count: 3,
    tags: ['卡点排查', '转化契机'],
    description: '灵感源于「星曜 + 煞忌 + 化解」思维：看清主体、识别消耗所在，并抓住化阻力为动力的转机。',
    sampleQuestions: ['这件事的卡点在哪里，怎么破局？', '目前最大的隐患和助力是什么？'],
    layoutType: 'triangle',
    positions: [
      { index: 0, label: '核心主题', short: '主题', hint: '需要解决的核心事项本身。' },
      { index: 1, label: '考验阻碍', short: '阻碍', hint: '容易造成拉扯、耗损或卡顿的环节。' },
      { index: 2, label: '转化契机', short: '转化', hint: '能化解阻力、打开局面的关键星力。' }
    ]
  },

  // ===== 单张快抽 =====
  {
    id: 'zw-single-daily',
    name: '每日一星',
    subtitle: '单张星曜指引',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: true,
    count: 1,
    tags: ['每日灵感', '快速觉察'],
    description: '每天抽一颗主星、吉煞辅星或四化，用简洁有力的东方星象意象开启今天的觉察。',
    sampleQuestions: ['今天的守护提醒是哪一颗星？', '此时此刻给我一个核心启发'],
    layoutType: 'single',
    positions: [
      { index: 0, label: '今日星曜', short: '主星', hint: '今日最呼应你的星曜特质、机会或提醒。' }
    ]
  },
  {
    id: 'zw-single-yesno',
    name: '是与否快测',
    subtitle: '星性 + 正逆位参考',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: false,
    count: 1,
    tags: ['快问快答', '直觉倾向'],
    description: '结合紫微星曜本身特质（主/吉/煞/四化）与正逆位状态，快速获取直觉倾向参考。',
    sampleQuestions: ['这件事现在适合立刻推进吗？', '今天适合主动沟通这个想法吗？'],
    layoutType: 'single',
    positions: [
      { index: 0, label: '倾向答复', short: '答复', hint: '吉星与正向四化多偏向推进，煞曜/化忌/逆位提示先审视再落子。' }
    ]
  },

  // ===== 进阶紫微特色牌阵 =====
  {
    id: 'zw-four-sanfang',
    name: '命财官迁四象阵',
    subtitle: '紫微特色 · 4张',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: true,
    count: 4,
    tags: ['紫微专属', '全景扫描'],
    description: '致敬紫微斗数经典的「三方四正」框架，一次查看自身状态、财帛资源、事业舞台与外界迁移际遇。',
    sampleQuestions: ['全面看看我近期的事业与财务状态', '接下来两个月我的整体能量分布如何？'],
    layoutType: 'grid-4',
    positions: [
      { index: 0, label: '命 · 自身状态', short: '命', hint: '当下的核心心态、底气与发力点。' },
      { index: 1, label: '财 · 资源财运', short: '财', hint: '金钱、人脉资源或价值变现动向。' },
      { index: 2, label: '官 · 事业学业', short: '官', hint: '工作推进、目标规划与舞台表现。' },
      { index: 3, label: '迁 · 外缘机遇', short: '迁', hint: '外部环境、他人反馈、出行或新契机。' }
    ]
  },
  {
    id: 'zw-five-wuxing',
    name: '斗数五张全景阵',
    subtitle: '根基 · 当下 · 助力 · 考验 · 落点',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 5,
    tags: ['深度梳理', '五维解析'],
    description: '以五个维度立体拆解一件重要事情，把助推力量和潜藏考验同时摊开在星盘上。',
    sampleQuestions: ['请深度拆解这个长期计划的整体走向', '我面临的重大选择需要注意哪些方面？'],
    layoutType: 'row-5',
    positions: [
      { index: 0, label: '根基背景', short: '根基', hint: '支撑或牵引整个事件的底层条件。' },
      { index: 1, label: '当下局势', short: '当下', hint: '眼下最显性的真实局面。' },
      { index: 2, label: '贵人助力', short: '助力', hint: '能够借力或带来转机的积极星曜。' },
      { index: 3, label: '考验盲点', short: '考验', hint: '容易踩坑、执念或消耗的地方。' },
      { index: 4, label: '最终落点', short: '落点', hint: '综合各方星力后的阶段结果。' }
    ]
  }
];
