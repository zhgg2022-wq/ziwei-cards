// Full 34-Card Ziwei Dou Shu Star & Sihua Deck
// 14 主星 + 6 吉星（含天魁、天钺）+ 6 煞星 + 红鸾、天喜 + 禄存、天马 + 4 四化 = 34 张
window.ZIWEI_DECK = [
  // ==================== 十四主星 ====================
  {
    id: 'zw01', name: '紫微', py: 'ZI WEI', group: 'major', groupLabel: '十四主星', element: '己土', symbol: '帝王皇冠', polarity: 'positive',
    upright: { keywords: ['尊贵统御', '大局观', '掌控主导', '贵人提携', '自我担当'], summary: '北斗帝座之星。代表自信、气度、领导力与核心位置，当前适合站出来统筹全局、做关键拍板。' },
    reversed: { keywords: ['孤高固执', '面子束缚', '听不进劝', '眼高手低', '过度扛责'], summary: '可能因过于看重面子或控制欲而陷入孤立；适当放下身段倾听他人意见，局面会顺得多。' }
  },
  {
    id: 'zw02', name: '天机', py: 'TIAN JI', group: 'major', groupLabel: '十四主星', element: '乙木', symbol: '浑天星盘', polarity: 'neutral',
    upright: { keywords: ['机智灵活', '策划分析', '快速应变', '灵感思辨', '顺势调整'], summary: '善变而智慧的谋士之星。擅长规划、调研与发现新角度，当下宜动脑找巧劲而非死磕蛮力。' },
    reversed: { keywords: ['想太多', '摇摆不定', '神经紧绷', '计划多变', '纸上谈兵'], summary: '思绪飞速运转却容易陷入内耗或反复推翻计划；选定一个可行方案先落地执行最关键。' }
  },
  {
    id: 'zw03', name: '太阳', py: 'TAI YANG', group: 'major', groupLabel: '十四主星', element: '丙火', symbol: '曜阳金乌', polarity: 'positive',
    upright: { keywords: ['光明磊落', '热情付出', '公开认可', '声名显扬', '正气担当'], summary: '温暖明亮的贵显之星。适合公开表达、展示成果、主动帮助他人，真诚透明会赢得信任与支持。' },
    reversed: { keywords: ['过度耗能', '光环压力', '付出失衡', '急躁爱表现', '光芒暂晦'], summary: '一直对外发光照顾别人可能让你悄悄透支；适度收敛精力先照亮自己，节奏更长久。' }
  },
  {
    id: 'zw04', name: '武曲', py: 'WU QU', group: 'major', groupLabel: '十四主星', element: '辛金', symbol: '古币战斧', polarity: 'positive',
    upright: { keywords: ['果断刚毅', '执行力强', '务实求财', '原则分明', '独立扛事'], summary: '正财与行动的刚星。讲究实效、干脆利落，非常适合处理财务、谈判、项目冲刺与关键决断。' },
    reversed: { keywords: ['过于强硬', '感情疏离', '计较得失', '固执不通融', '资金压力'], summary: '说话或行事可能过于直白冷硬，让人感到距离感；在原则之外加一点人情温度会更好推进。' }
  },
  {
    id: 'zw05', name: '天同', py: 'TIAN TONG', group: 'major', groupLabel: '十四主星', element: '壬水', symbol: '福禄葫芦', polarity: 'positive',
    upright: { keywords: ['和乐自在', '福气缓冲', '温和包容', '享受当下', '人缘和善'], summary: '最具福气的协调之星。心态松弛、善待自己与身边人，哪怕遇到风波也能软着陆、化险为夷。' },
    reversed: { keywords: ['懒散拖延', '逃避压力', '缺乏冲劲', '玻璃心', '安于舒适'], summary: '可能因为太追求舒服而把该做的事一拖再拖；用温和的小目标启动行动，避免温水煮青蛙。' }
  },
  {
    id: 'zw06', name: '廉贞', py: 'LIAN ZHEN', group: 'major', groupLabel: '十四主星', element: '丁火 · 己土', symbol: '赤焰莲花', polarity: 'neutral',
    upright: { keywords: ['烈性魅力', '公关交际', '规则洞察', '情感浓烈', '创意突破'], summary: '次桃花与律法之星，兼具敏锐直觉、强大吸引力与鲜明底线，适合公关、设计、沟通与破格创新。' },
    reversed: { keywords: ['执念较劲', '情绪上头', '人际复杂', '自我折磨', '边界失衡'], summary: '容易在感情、原则或输赢上钻牛角尖；先降温抽离一步，看清什么是真正值得投入的。' }
  },
  {
    id: 'zw07', name: '天府', py: 'TIAN FU', group: 'major', groupLabel: '十四主星', element: '戊土', symbol: '宝库玉匣', polarity: 'positive',
    upright: { keywords: ['稳重守成', '财库丰足', '统筹管理', '踏实可靠', '包容厚重'], summary: '南斗令主、天然财库。善于整合资源、维系稳定与长期积累，当前最适合求稳、蓄力与妥善管理。' },
    reversed: { keywords: ['保守畏缩', '过度计较', '停滞慢热', '缺乏魄力', '囤积负担'], summary: '可能因为太求安稳而错过变化窗口，或把资源攥得太紧失去活力；适当流动才能越积越多。' }
  },
  {
    id: 'zw08', name: '太阴', py: 'TAI YIN', group: 'major', groupLabel: '十四主星', element: '癸水', symbol: '广寒新月', polarity: 'positive',
    upright: { keywords: ['细腻温柔', '暗中积累', '直觉审美', '居家安宁', '细水长流'], summary: '柔和滋养的富星。擅长筹划幕后、打理生活与感受细节，用安静而持续的节奏自然收获回报。' },
    reversed: { keywords: ['多愁善感', '情绪内耗', '优柔寡断', '隐忍委屈', '安全焦虑'], summary: '心里想得多、说得少，容易在夜深时放大担忧；找一个信任的人坦诚聊聊，月光就会重新柔和。' }
  },
  {
    id: 'zw09', name: '贪狼', py: 'TAN LANG', group: 'major', groupLabel: '十四主星', element: '甲木 · 癸水', symbol: '孤月银狼', polarity: 'neutral',
    upright: { keywords: ['多元魅力', '欲望驱动', '才艺灵感', '社交活跃', '野心机遇'], summary: '大桃花与才艺之星。对生活充满好奇与渴望，极利于拓展人脉、展示魅力、学习新技能与把握机遇。' },
    reversed: { keywords: ['贪多嚼不烂', '三分钟热度', '浮躁分心', '诱惑干扰', '虚荣攀比'], summary: '选项与欲望太多容易分散火力；收拢注意力锁定最核心的 1～2 件事，反而收获更丰。' }
  },
  {
    id: 'zw10', name: '巨门', py: 'JU MEN', group: 'major', groupLabel: '十四主星', element: '癸水', symbol: '青铜古门', polarity: 'neutral',
    upright: { keywords: ['深刻洞察', '口才表达', '追问真相', '专业研究', '直言破雾'], summary: '暗星亦是口才之星。善于抽丝剥茧看透表象，非常适合表达演讲、调研分析、谈判及直面真问题。' },
    reversed: { keywords: ['口舌是非', '疑神疑鬼', '误会隔阂', '说话太冲', '闷声猜忌'], summary: '沟通时容易词不达意或过度脑补坏意；多核实事实、表达更留余地，就能避开多余摩擦。' }
  },
  {
    id: 'zw11', name: '天相', py: 'TIAN XIANG', group: 'major', groupLabel: '十四主星', element: '壬水', symbol: '蟠龙印玺', polarity: 'positive',
    upright: { keywords: ['公正辅佐', '体面优雅', '信誉保障', '协调平衡', '合作共赢'], summary: '印星与宰相之星。注重公平、品质、契约与人情平衡，是绝佳的合作伙伴，适合居中协调与敲定合作。' },
    reversed: { keywords: ['随波逐流', '过度讨好', '缺乏主见', '形式主义', '左右为难'], summary: '太照顾各方感受反而委屈或模糊了自己的立场；先明确自己的底线，再去寻求双赢。' }
  },
  {
    id: 'zw12', name: '天梁', py: 'TIAN LIANG', group: 'major', groupLabel: '十四主星', element: '戊土', symbol: '青松仙鹤', polarity: 'positive',
    upright: { keywords: ['长辈荫庇', '逢凶化吉', '正直担当', '经验智慧', '照顾他人'], summary: '清贵厚重的荫星。自带解厄之力与长者风范，容易得前辈贵人指点，遇阻常有峰回路转的庇护。' },
    reversed: { keywords: ['好为人师', '老成固执', '自找麻烦', '孤高挑剔', '操心过多'], summary: '太爱替别人操心或讲道理容易让人吃不消；管好自己的节奏、把选择权还给他人更轻松。' }
  },
  {
    id: 'zw13', name: '七杀', py: 'QI SHA', group: 'major', groupLabel: '十四主星', element: '庚金 · 丁火', symbol: '镇岳长剑', polarity: 'neutral',
    upright: { keywords: ['果敢冲锋', '雷厉风行', '魄力破局', '独立担当', '大刀阔斧'], summary: '孤克肃杀却极富魄力的将星。适合快速斩断拖泥带水、开拓新战场，越有挑战越能激发出真本事。' },
    reversed: { keywords: ['急躁硬碰', '精力耗竭', '孤军奋战', '冲动决裂', '情绪紧绷'], summary: '锋芒过利容易误伤关系或把自己逼到极限；学会收剑蓄力、留点缓冲空间才能走得长远。' }
  },
  {
    id: 'zw14', name: '破军', py: 'PO JUN', group: 'major', groupLabel: '十四主星', element: '癸水', symbol: '破浪战戟', polarity: 'neutral',
    upright: { keywords: ['破旧立新', '大胆颠覆', '先锋开创', '剧烈转型', '不破不立'], summary: '变动与开创之先锋。代表彻底推翻不合时宜的旧模式去拥抱全新可能，过程虽波动却充满生命力。' },
    reversed: { keywords: ['为变而变', '盲目消耗', '反复折腾', '缺乏收尾', '难以安定'], summary: '变动前先想清楚要建立什么新秩序，避免只顾拆旧却没精力善后，稳步推进更省力。' }
  },

  // ==================== 六吉星（含天魁、天钺） ====================
  {
    id: 'zw15', name: '左辅', py: 'ZUO FU', group: 'lucky', groupLabel: '六吉星', element: '戊土', symbol: '祥云羽翼', polarity: 'positive',
    upright: { keywords: ['同伴助力', '稳健协作', '贵人扶持', '实力倍增', '踏实后盾'], summary: '实实在在的左翼帮手。提示你不必单打独斗，主动寻求团队、朋友或同事配合会事半功倍。' },
    reversed: { keywords: ['配合错位', '依赖他人', '帮倒忙提醒', '步调不一', '孤立感'], summary: '协作中记得把分工和期待说透彻，否则再好的帮手也可能出现节奏偏差。' }
  },
  {
    id: 'zw16', name: '右弼', py: 'YOU BI', group: 'lucky', groupLabel: '六吉星', element: '癸水', symbol: '双环玉佩', polarity: 'positive',
    upright: { keywords: ['柔韧圆融', '异缘支持', '隐形助力', '默契衔接', '巧解难题'], summary: '灵动细腻的右翼辅星。擅长润滑人际、带来意想不到的幕后支援与融洽的合作氛围。' },
    reversed: { keywords: ['边界模糊', '情绪牵扯', '多余选项', '犹豫拖延', '关系混淆'], summary: '人缘好是优势，但若在情感或工作上边界不清，反而容易滋生不必要的拉扯与误解。' }
  },
  {
    id: 'zw17', name: '文昌', py: 'WEN CHANG', group: 'lucky', groupLabel: '六吉星', element: '辛金', symbol: '紫毫毛笔', polarity: 'positive',
    upright: { keywords: ['金榜学业', '文书合同', '条理逻辑', '表达流畅', '正规资质'], summary: '科甲与文书之吉星。非常利于考试、论文、面试、签约文件、梳理规则及专业知识提升。' },
    reversed: { keywords: ['文书疏漏', '条款瑕疵', '思虑刻板', '沟通误读', '死记硬背'], summary: '签署重要文件或发出关键消息前务必多核对一遍细节，警惕遗漏小字条款或表述僵硬。' }
  },
  {
    id: 'zw18', name: '文曲', py: 'WEN QU', group: 'lucky', groupLabel: '六吉星', element: '癸水', symbol: '古琴音律', polarity: 'positive',
    upright: { keywords: ['灵思创意', '艺术审美', '口才魅力', '柔情共鸣', '巧妙表达'], summary: '灵动而富有感染力的才艺吉星。适合创作、演讲、感情沟通与发现日常生活里的美妙灵感。' },
    reversed: { keywords: ['多情多思', '话术误导', '不够严谨', '感性冲动', '情绪波动'], summary: '灵感虽然丰富，但遇到现实合同与财务判断时别光靠感觉，记得拉回理性核验一下。' }
  },
  {
    id: 'zw19', name: '天魁', py: 'TIAN KUI', group: 'lucky', groupLabel: '六吉星', element: '丙火', symbol: '昼贵金灯', polarity: 'positive',
    upright: { keywords: ['阳贵显助', '明面提携', '关键机会', '前辈赏识', '顺水推舟'], summary: '六吉中的昼贵人星。象征公开、直接的帮助与机会（多来自上司、师长或权威人士），勇敢去争取吧。' },
    reversed: { keywords: ['错失机遇', '拉不下脸', '贵人暂缓', '过度期待', '独自硬扛'], summary: '明明身边有可以开口请教的途径，别因为不好意思而一直独自摸索。' }
  },
  {
    id: 'zw20', name: '天钺', py: 'TIAN YUE', group: 'lucky', groupLabel: '六吉星', element: '丁火', symbol: '夜贵玉斧', polarity: 'positive',
    upright: { keywords: ['阴贵暗助', '悄然解围', '柔性机遇', '暗线牵线', '化险为夷'], summary: '六吉中的夜贵人星。往往在你没察觉的地方默默铺路、提供线索或温和解围，保持善意自然相逢。' },
    reversed: { keywords: ['忽视暗示', '错过善意', '线索延迟', '心存疑虑', '配合慢热'], summary: '留意身边看似不起眼的小建议或顺手帮忙，里面可能就藏着你正需要的突破钥匙。' }
  },

  // ==================== 六煞星 ====================
  {
    id: 'zw21', name: '擎羊', py: 'QING YANG', group: 'malefic', groupLabel: '六煞星', element: '庚金 · 丙火', symbol: '盘角战羊', polarity: 'negative',
    upright: { keywords: ['尖锐冲突', '直冲突破', '果决切割', '竞争压力', '留意擦伤'], summary: '刚烈锋利的刑伤星。一方面容易引爆摩擦或急躁碰撞，另一方面也代表突破瓶颈的爆发冲劲。' },
    reversed: { keywords: ['收敛锋芒', '冷处理降温', '暗中较劲', '回避正面', '修复余波'], summary: '硬碰硬只会徒增损耗；先收一收火气，把锋利变成专注力去攻克手头目标更划算。' }
  },
  {
    id: 'zw22', name: '陀罗', py: 'TUO LUO', group: 'malefic', groupLabel: '六煞星', element: '辛金 · 丁火', symbol: '旋纹陀螺', polarity: 'negative',
    upright: { keywords: ['原地纠缠', '拖延磨砺', '反复拉扯', '执着深挖', '节奏缓慢'], summary: '旋绕不前却极能磨出耐心的煞星。容易出现“快好了又卡住”的拖延感，但也适合深度钻研磨功夫。' },
    reversed: { keywords: ['跳出循环', '准备松绑', '剪断纠葛', '失去耐心', '渐见起色'], summary: '一直在原地打转的消耗终于开始减速，勇敢做出那个你拖了很久的干脆决定吧。' }
  },
  {
    id: 'zw23', name: '火星', py: 'HUO XING', group: 'malefic', groupLabel: '六煞星', element: '丙火', symbol: '烈焰火球', polarity: 'negative',
    upright: { keywords: ['骤然爆发', '急躁催促', '突发状况', '瞬时推进', '火气易燃'], summary: '暴烈而迅速的明火之星。情绪和局势都容易“一下子炸开”，但若控制得当也能瞬间打破沉闷僵局。' },
    reversed: { keywords: ['余烬未熄', '急火转闷', '虚惊一场', '精力骤降', '后劲不足'], summary: '表面平静下来但心里可能还憋着一口气；给情绪找个健康出口（运动或倾诉），别憋成内伤。' }
  },
  {
    id: 'zw24', name: '铃星', py: 'LING XING', group: 'malefic', groupLabel: '六煞星', element: '丁火', symbol: '铜风铃', polarity: 'negative',
    upright: { keywords: ['暗火闷烧', '持久警觉', '隐秘焦躁', '心思细腻', '慢性压力'], summary: '不同于火星的爆发，铃星是持续隐隐作响的暗火。提醒你别把不满一直积攒压在心底慢慢发酵。' },
    reversed: { keywords: ['心结松开', '警示解除', '释怀放下', '不再纠结', '恢复平静'], summary: '一直萦绕在耳边让你放不下的小小不安开始安静下来，可以好好睡一觉、安心休整。' }
  },
  {
    id: 'zw25', name: '地空', py: 'DI KONG', group: 'malefic', groupLabel: '六煞星', element: '丁火', symbol: '虚空星环', polarity: 'negative',
    upright: { keywords: ['半空落差', '天马行空', '断舍离悟', '计划落空', '灵性超脱'], summary: '充满哲学感与意外落差的空星。在世俗算计上易有“一场空”，却极利于创意灵感、艺术与放下执念。' },
    reversed: { keywords: ['逐渐落地', '认清现实', '不再空想', '补足基础', '回归务实'], summary: '漂浮在半空的想法终于开始回到地面，把愿景拆解成今天可做的实事就会踏实许多。' }
  },
  {
    id: 'zw26', name: '地劫', py: 'DI JIE', group: 'malefic', groupLabel: '六煞星', element: '丙火', symbol: '裂峰惊雷', polarity: 'negative',
    upright: { keywords: ['突发耗损', '打破常规', '波动洗牌', '意外开销', '重构机遇'], summary: '带来波动与破财提醒的劫星。遇到意外支出或计划变动时先稳住心态，及时止损反而腾出新空间。' },
    reversed: { keywords: ['风波渐平', '止损保稳', '吸取教训', '重整旗鼓', '避开暗坑'], summary: '最颠簸的一段正在收尾，盘点手里还能掌控的资源，一步步把根基重新筑牢即可。' }
  },

  // ==================== 桃花喜曜与禄马辅星 ====================
  {
    id: 'zw27', name: '红鸾', py: 'HONG LUAN', group: 'peach', groupLabel: '桃花喜曜', element: '癸水', symbol: '红鸾飞鸟', polarity: 'positive',
    upright: { keywords: ['正缘心动', '喜事临门', '人缘绽放', '魅力升温', '浪漫开启'], summary: '紫微里最吉祥的正桃花星。代表心动相遇、关系升温、形象变美及令人开心的喜庆好消息。' },
    reversed: { keywords: ['缘分慢热', '略显羞怯', '错位期待', '桃色干扰', '暂未表白'], summary: '好感可能还停留在试探阶段，或者自己对关系抱有太理想的滤镜；真诚自然相处最重要。' }
  },
  {
    id: 'zw28', name: '天喜', py: 'TIAN XI', group: 'peach', groupLabel: '桃花喜曜', element: '壬水', symbol: '庆喜花灯', polarity: 'positive',
    upright: { keywords: ['欢喜庆祝', '好消息来', '气氛轻松', '添喜增福', '愉悦互动'], summary: '轻快明亮的喜庆之星。预示着愉快聚会、被表扬、收到好消息或生活中的小确幸接连到来。' },
    reversed: { keywords: ['欢喜暂缓', '期待落差', '笑里藏疲', '表面热闹', '小插曲'], summary: '开心之余别忘了照顾实际细节，或者原定庆祝计划略微推迟，保持松弛好心态即可。' }
  },
  {
    id: 'zw29', name: '禄存', py: 'LU CUN', group: 'lucky', groupLabel: '财禄辅星', element: '己土', symbol: '金元宝', polarity: 'positive',
    upright: { keywords: ['稳固财源', '厚实积累', '天然护身', '福禄留存', '务实稳妥'], summary: '实打实的爵禄与解厄之星。象征稳定收入、储蓄增长与可靠保障，慢一点但每一步都极其踏实。' },
    reversed: { keywords: ['过度守财', '孤立戒备', '资源僵滞', '花销紧绷', '错失合作'], summary: '禄存怕攥得太死导致孤立，适当分享和流通资源，反而能吸引更大的福禄进来。' }
  },
  {
    id: 'zw30', name: '天马', py: 'TIAN MA', group: 'lucky', groupLabel: '财禄辅星', element: '丙火', symbol: '踏云飞马', polarity: 'neutral',
    upright: { keywords: ['奔波变动', '远行机会', '活跃提速', '跨界移动', '马不停蹄'], summary: '象征出行、搬迁、换工作、异地往来与飞快加速的节奏。动起来反而生财生机，别原地闷着。' },
    reversed: { keywords: ['奔波徒劳', '行程延误', '疲于应付', '方向乱窜', '渴望歇脚'], summary: '一直忙着赶路却忘了看清要去哪儿；先停下来校准一下方向，能省掉一半冤枉力气。' }
  },

  // ==================== 四化 ====================
  {
    id: 'sh01', name: '化禄', py: 'HUA LU', group: 'sihua', groupLabel: '四化飞星', element: '', symbol: '丰盈宝瓶', polarity: 'positive',
    upright: { keywords: ['顺遂丰收', '财缘双丰', '乐观舒展', '机会敞开', '缘起美好'], summary: '四化中最讨喜的“增福剂”。代表资源流入、心情愉悦、事情自然顺畅推进，像春天播种自带暖阳。' },
    reversed: { keywords: ['来去匆匆', '疏于留存', '过度乐观', '散漫安逸', '回报打折'], summary: '好运气到了也要懂得及时接住和落袋为安，避免因为太过顺心而放松细节管理。' }
  },
  {
    id: 'sh02', name: '化权', py: 'HUA QUAN', group: 'sihua', groupLabel: '四化飞星', element: '', symbol: '曜金权杖', polarity: 'positive',
    upright: { keywords: ['掌控主导', '能力跃升', '果断推进', '成就野心', '担当重任'], summary: '赋予强大能量与话语权的“执行器”。非常适合争取主动权、立定规则、攻克硬骨头并脱颖而出。' },
    reversed: { keywords: ['强势霸道', '控制过头', '引发对抗', '压力爆表', '难以放权'], summary: '太想事事由自己说了算容易让周围人紧绷；试着适度放手协作，掌控力反而更稳固。' }
  },
  {
    id: 'sh03', name: '化科', py: 'HUA KE', group: 'sihua', groupLabel: '四化飞星', element: '', symbol: '桂冠玉牌', polarity: 'positive',
    upright: { keywords: ['声名清贵', '贵人解厄', '口碑认可', '斯文优雅', '灵感清晰'], summary: '四化中最温柔体面的“缓冲垫”。利于考试、求职、形象口碑提升，遇急事往往能体面化解。' },
    reversed: { keywords: ['虚名累人', '爱面子', '过度粉饰', '进度偏缓', '难做决断'], summary: '为了维持体面或别人眼中的好印象可能会委屈自己；诚实面对真实需求才是最舒坦的。' }
  },
  {
    id: 'sh04', name: '化忌', py: 'HUA JI', group: 'sihua', groupLabel: '四化飞星', element: '', symbol: '缠结双环', polarity: 'negative',
    upright: { keywords: ['执念牵挂', '卡点考验', '收束归档', '过度投入', '必修功课'], summary: '未必等于坏事，而是你此刻“最放不下、最耗心神”的地方。直面执念、及时止损或专注深挖反而能脱胎换骨。' },
    reversed: { keywords: ['执念松绑', '走出牛角尖', '压力退散', '看开释怀', '迎来转机'], summary: '原本紧紧拽住你的心结正在松开！一旦不再反复纠缠同一点，新的可能性立刻就会浮现。' }
  }
];
