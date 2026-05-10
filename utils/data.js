// 动植物百科 - 数据模块
// 包含所有动植物的详细信息、生长过程、知识典故等

const animals = [
  {
    id: 'animal_001',
    name: '穿山甲',
    alias: '鲮鲤',
    category: 'animal',
    tags: ['哺乳动物', '珍稀动物', '森林'],
    emoji: '🦔',
    cover: '/images/animals/pangolin.png',
    summary: '穿山甲是世界上被非法贩运最多的哺乳动物，全身覆盖着坚硬的鳞片，以蚂蚁和白蚁为食。',
    description: '穿山甲是哺乳纲鳞甲目穿山甲科动物的统称，共8个物种。它们体长30-100厘米，体重2-35千克。全身覆盖着由角蛋白构成的鳞片，就像穿了一件"铠甲"。当遇到危险时，穿山甲会蜷缩成一个球，用鳞片保护自己。',
    habitat: '热带和亚热带森林、灌木丛',
    diet: '蚂蚁、白蚁及其幼虫',
    lifespan: '13-20年',
    conservationStatus: '极危',
    growthStages: [
      {
        stage: '幼崽期',
        age: '0-3个月',
        description: '刚出生的穿山甲宝宝只有手掌大小，鳞片柔软呈淡粉色，趴在妈妈尾巴上出行。',
        icon: '🐣',
        image: '/images/growth/pangolin-1.png'
      },
      {
        stage: '幼年期',
        age: '3-8个月',
        description: '鳞片逐渐变硬变深，开始学习用长舌头舔食蚂蚁，但仍依赖母亲。',
        icon: '🌱',
        image: '/images/growth/pangolin-2.png'
      },
      {
        stage: '亚成体',
        age: '8-18个月',
        description: '可以独立觅食，鳞片已完全硬化，开始独自挖掘洞穴居住。',
        icon: '🌿',
        image: '/images/growth/pangolin-3.png'
      },
      {
        stage: '成年期',
        age: '18个月以上',
        description: '体长可达50-100厘米，拥有完整的防御能力，是森林中白蚁的天然克星。',
        icon: '🌳',
        image: '/images/growth/pangolin-4.png'
      }
    ],
    funFacts: [
      '穿山甲的舌头比身体还长！不用时缩在胸腔里的鞘中。',
      '一只穿山甲一年能吃掉7000万只蚂蚁和白蚁，是天然的"森林卫士"。',
      '穿山甲的鳞片和我们的指甲一样，都是角蛋白构成的。'
    ],
    stories: '古人认为穿山甲能穿山破石，因此得名。李时珍在《本草纲目》中记载："鲮鲤，其形肖鲤，穴陵而居，故曰鲮鲤。"实际上穿山甲只是在泥土中挖洞觅食蚂蚁而已。如今，所有8种穿山甲都被列为濒危物种，需要我们共同保护。',
    source: '《本草纲目》《中国动物志》',
    voiceText: '穿山甲，哺乳纲鳞甲目穿山甲科动物，全身覆盖角质鳞片，以蚂蚁和白蚁为食，是国家一级保护动物。'
  },
  {
    id: 'animal_002',
    name: '萤火虫',
    alias: '夜光虫、照磷',
    category: 'animal',
    tags: ['昆虫', '湿地', '夏夜'],
    emoji: '✨',
    cover: '/images/animals/firefly.png',
    summary: '夏夜里的星光精灵，用生物荧光点亮夜空，是城市孩子很少能见到的神奇昆虫。',
    description: '萤火虫是鞘翅目萤科昆虫的统称，全球已知约2000种。它们的腹部有特殊的发光器官，通过荧光素和荧光素酶的化学反应产生冷光。不同种类的萤火虫会发出不同频率的闪光，就像用光在"说话"。',
    habitat: '潮湿的草地、溪流边、树林中',
    diet: '幼虫捕食蜗牛和蚯蚓，成虫多不进食或吃花蜜',
    lifespan: '1-2年（含幼虫期），成虫仅7-30天',
    conservationStatus: '易危',
    growthStages: [
      {
        stage: '卵期',
        age: '2-4周',
        description: '萤火虫的卵在湿润的土壤或苔藓中孵化，有些卵在暗处也会微微发光！',
        icon: '🥚',
        image: '/images/growth/firefly-1.png'
      },
      {
        stage: '幼虫期',
        age: '6-12个月',
        description: '幼虫生活在潮湿处，也会发光，是蜗牛的"克星"。它们用毒液麻痹蜗牛后吸食。',
        icon: '🐛',
        image: '/images/growth/firefly-2.png'
      },
      {
        stage: '蛹期',
        age: '2-4周',
        description: '幼虫在泥土中化蛹，身体开始发生巨大变化，逐渐长出翅膀。',
        icon: '🔮',
        image: '/images/growth/firefly-3.png'
      },
      {
        stage: '成虫期',
        age: '7-30天',
        description: '长出翅膀，开始用闪烁的荧光寻找伴侣。雄虫在空中飞舞发光，雌虫在草丛中回应。',
        icon: '🌟',
        image: '/images/growth/firefly-4.png'
      }
    ],
    funFacts: [
      '萤火虫的光是冷光，几乎100%的能量都转化成了光，比我们用的灯泡效率高多了！',
      '城市光污染让萤火虫找不到伴侣，这就是为什么城里几乎看不到萤火虫了。',
      '古人叫萤火虫"照磷"，"囊萤夜读"说的就是晋代车胤用萤火虫照明读书的故事。'
    ],
    stories: '"囊萤映雪"是著名的勤学典故。晋代车胤家贫买不起灯油，便用白绢袋装数十只萤火虫照亮读书，后来成为大官。这个故事告诉我们萤火虫的光有多亮——虽然实际上只能勉强看清字而已。不过比起萤火虫的辛苦发光，更辛苦的可能是抓萤火虫的过程吧！',
    source: '《晋书·车胤传》《昆虫记》',
    voiceText: '萤火虫，鞘翅目萤科昆虫，腹部具有发光器官，通过荧光素和荧光素酶的化学反应产生冷光。成虫寿命仅7到30天。'
  },
  {
    id: 'animal_003',
    name: '中华鲟',
    alias: '鳇鱼、鲟鲨',
    category: 'animal',
    tags: ['鱼类', '珍稀动物', '河流'],
    emoji: '🐋',
    cover: '/images/animals/sturgeon.png',
    summary: '与恐龙同时代的"活化石"，在长江中游弋了1.4亿年，是国家一级保护动物。',
    description: '中华鲟是硬骨鱼纲鲟形目鲟科鱼类，体长可达4米，体重可达500千克。它们起源于白垩纪，是现存最原始的鱼类之一。中华鲟是典型的溯河产卵洄游性鱼类，在大海中成长，回到长江上游产卵。',
    habitat: '长江流域及东海、黄海近海',
    diet: '小鱼、虾、蟹等底栖动物',
    lifespan: '30-50年',
    conservationStatus: '极危',
    growthStages: [
      {
        stage: '鱼卵期',
        age: '孵化前',
        description: '中华鲟妈妈在长江上游的卵石滩上产下数十万粒鱼卵，鱼卵粘在石头上孵化。',
        icon: '🥚',
        image: '/images/growth/sturgeon-1.png'
      },
      {
        stage: '仔鱼期',
        age: '0-2个月',
        description: '刚孵化的仔鱼带着卵黄囊，像个小黑点，顺流而下向大海进发。',
        icon: '🐟',
        image: '/images/growth/sturgeon-2.png'
      },
      {
        stage: '幼鱼期',
        age: '2个月-5年',
        description: '进入长江口咸淡水区域，逐渐适应海水生活，体长可达30厘米。',
        icon: '🐠',
        image: '/images/growth/sturgeon-3.png'
      },
      {
        stage: '成鱼期',
        age: '5年以上',
        description: '在近海生长至性成熟，体长可达2-4米，然后历尽艰辛回到长江产卵，完成生命循环。',
        icon: '🐋',
        image: '/images/growth/sturgeon-4.png'
      }
    ],
    funFacts: [
      '中华鲟的洄游路程超过3000公里，堪称鱼类中的"马拉松冠军"。',
      '中华鲟没有牙齿，嘴巴在头的下方，像吸尘器一样在河底吸食食物。',
      '它们身上有5行骨板，像穿了一副古老的铠甲，这是从恐龙时代遗留下来的特征。'
    ],
    stories: '中华鲟被称为"长江鱼王"，古称"鳇"。相传它因为体型巨大，常被误认为是水中的龙。民间传说中华鲟能逆流而上跳过龙门化身为龙，这也是"鲤鱼跳龙门"传说的原型之一。实际上中华鲟确实能逆流而上数千公里回到出生地产卵，这种执着令人敬佩。',
    source: '《中国动物志》《长江鱼类》',
    voiceText: '中华鲟，硬骨鱼纲鲟形目鲟科鱼类，体长可达4米，是现存最古老的鱼类之一，被称为活化石，国家一级保护动物。'
  },
  {
    id: 'animal_004',
    name: '大熊猫',
    alias: '猫熊、竹熊',
    category: 'animal',
    tags: ['哺乳动物', '国宝', '竹林'],
    emoji: '🐼',
    cover: '/images/animals/panda.png',
    summary: '中国的国宝，黑白相间的外表下藏着一个古老物种的生存智慧。',
    description: '大熊猫是食肉目熊科动物，却以竹子为主食。它们在地球上生存了至少800万年，被称为"活化石"和"中国国宝"。大熊猫体型肥硕，头圆尾短，黑白相间的毛色让它们在雪地和竹林中都能很好地隐蔽。',
    habitat: '海拔1200-3400米的温带竹林',
    diet: '竹子（占食物的99%），偶尔吃小型动物',
    lifespan: '20-30年',
    conservationStatus: '易危',
    growthStages: [
      {
        stage: '新生期',
        age: '0-1个月',
        description: '刚出生的熊猫宝宝只有老鼠大小，约100克，全身粉红，眼睛看不见，完全没有毛。',
        icon: '👶',
        image: '/images/growth/panda-1.png'
      },
      {
        stage: '幼崽期',
        age: '1-6个月',
        description: '长出黑白毛发，开始睁开眼睛，学习爬行。熊猫妈妈会非常精心地照顾宝宝。',
        icon: '🐣',
        image: '/images/growth/panda-2.png'
      },
      {
        stage: '幼年期',
        age: '6个月-2岁',
        description: '开始吃竹子，学习攀爬和独立生活，但仍然依赖母亲。',
        icon: '🌿',
        image: '/images/growth/panda-3.png'
      },
      {
        stage: '成年期',
        age: '4-6岁以上',
        description: '体重可达80-120千克，每天要吃12-38千克竹子，成为竹林中的悠然大侠。',
        icon: '🌳',
        image: '/images/growth/panda-4.png'
      }
    ],
    funFacts: [
      '大熊猫的"黑眼圈"其实是为了在雪地里互相识别和威慑敌人！',
      '大熊猫虽然属于食肉目，但它的消化系统还是食肉动物的，所以吃竹子吸收率只有17%，必须不停地吃。',
      '熊猫的"伪拇指"其实是一根变大的腕骨，帮助它们抓住竹子。'
    ],
    stories: '大熊猫在古代被称为"食铁兽"，《尔雅》中记载："貘，似熊，小头，黑白驳。"传说蚩尤骑着大熊猫与黄帝作战，可见熊猫在古人眼中是相当勇猛的。谁能想到这个圆滚滚的"战兽"后来变成了卖萌为国宝的"滚滚"呢？',
    source: '《尔雅》《本草纲目》',
    voiceText: '大熊猫，食肉目熊科动物，以竹子为主食，被称为活化石和中国国宝，是世界自然基金会会标上的动物。'
  },
  {
    id: 'animal_005',
    name: '变色龙',
    alias: '避役',
    category: 'animal',
    tags: ['爬行动物', '热带', '变色'],
    emoji: '🦎',
    cover: '/images/animals/chameleon.png',
    summary: '大自然的调色大师，眼睛可以360度旋转，舌头弹射速度比喷气式飞机还快。',
    description: '变色龙是爬行纲避役科动物的统称，主要分布在非洲和马达加斯加岛。它们以变色能力闻名，但实际上变色龙变色主要不是为了伪装，而是为了表达情绪和交流。变色龙的双眼可以独立转动，实现360度视野。',
    habitat: '热带和亚热带雨林、灌木丛',
    diet: '昆虫、小型蜥蜴',
    lifespan: '3-10年',
    conservationStatus: '易危',
    growthStages: [
      {
        stage: '孵化期',
        age: '4-12个月（卵）',
        description: '变色龙妈妈在泥土中产下20-80枚卵，小型种4个月孵化，大型种可能要一年。',
        icon: '🥚',
        image: '/images/growth/chameleon-1.png'
      },
      {
        stage: '幼体期',
        age: '0-4个月',
        description: '刚孵化的幼体就已经是"迷你版"变色龙，能变色、能弹舌，只是体型小很多。',
        icon: '🦎',
        image: '/images/growth/chameleon-2.png'
      },
      {
        stage: '亚成体',
        age: '4-8个月',
        description: '快速成长，色彩变化能力增强，开始建立领地意识。',
        icon: '🌿',
        image: '/images/growth/chameleon-3.png'
      },
      {
        stage: '成体期',
        age: '8个月以上',
        description: '达到最大体型，色彩最为丰富多变，是雨林中最引人注目的"时尚达人"。',
        icon: '🌳',
        image: '/images/growth/chameleon-4.png'
      }
    ],
    funFacts: [
      '变色龙的舌头弹射速度可达每秒26个身长，加速度是重力的264倍——比战斗机弹射还快！',
      '变色龙变色靠的是皮肤中的纳米晶体，改变晶体间距就能改变颜色，就像调色盘一样。',
      '变色龙的两只眼睛可以各看各的方向，一只看前方一只看后方，360度无死角。'
    ],
    stories: '变色龙在中国古代被称为"避役"，意思是"逃避劳役"。古人认为它善于隐藏自己，是一种有智慧的动物。在西方，变色龙则被视为善于伪装的象征。莎士比亚在《哈姆雷特》中写道："变色龙只吃空气"，这是当时人们对变色龙的误解——它们其实是凶猛的猎手。',
    source: '《动物学大全》法布尔《昆虫记》',
    voiceText: '变色龙，爬行纲避役科动物，以变色能力闻名，双眼可独立转动，舌头弹射速度极快，主要分布在非洲。'
  }
]

const plants = [
  {
    id: 'plant_001',
    name: '含羞草',
    alias: '知羞草、怕丑草',
    category: 'plant',
    tags: ['草本植物', '热带', '触碰反应'],
    emoji: '🌿',
    cover: '/images/plants/mimosa.png',
    summary: '一碰就害羞地合拢叶子的神奇植物，是城市小朋友最想养的植物之一。',
    description: '含羞草是豆科含羞草属多年生草本植物，原产南美洲热带地区。它的叶片对触碰极为敏感，受到刺激后小叶会迅速合拢，叶柄下垂，几分钟后才恢复原状。这是植物界最快速的运动会之一。',
    habitat: '热带和亚热带地区的旷野、灌木丛',
    diet: '光合作用自养，喜阳光',
    lifespan: '1-2年（常作一年生栽培）',
    conservationStatus: '无危',
    growthStages: [
      {
        stage: '种子期',
        age: '播种后7-10天',
        description: '含羞草的种子像小小的扁豆，泡水后种皮变软，7-10天就能发芽。',
        icon: '🫘',
        image: '/images/growth/mimosa-1.png'
      },
      {
        stage: '幼苗期',
        age: '2-4周',
        description: '长出第一对真叶，这时候碰它还不会"害羞"——感受器官还没发育好。',
        icon: '🌱',
        image: '/images/growth/mimosa-2.png'
      },
      {
        stage: '生长期',
        age: '1-3个月',
        description: '长出更多复叶，每片复叶上有20-40对小叶，触碰后会快速合拢，像害羞了一样。',
        icon: '🌿',
        image: '/images/growth/mimosa-3.png'
      },
      {
        stage: '花期',
        age: '3个月以上',
        description: '开出粉红色球状小花，像小绒球一样可爱。花后结出豆荚状果实。',
        icon: '🌸',
        image: '/images/growth/mimosa-4.png'
      }
    ],
    funFacts: [
      '含羞草"害羞"其实是自我保护！合拢叶子让食草动物以为它是枯叶就不吃了。',
      '含羞草的反应速度只有0.08秒，比眨眼还快！它是靠叶枕中细胞水分快速流动实现的。',
      '如果频繁触碰含羞草，它会"累"，反应变慢——就像人被逗多了也会烦一样。'
    ],
    stories: '含羞草在古代被称为"知羞草"。清代诗人陈淏子在《花镜》中写道："人手触之，其叶自合，如人知羞之状。"古人觉得植物也会害羞，所以给它起了这么可爱的名字。含羞草在日语中叫"お JE み草"（害羞草），全世界的人们都觉得它会害羞呢！不过科学家说它其实不是害羞，而是在说"别碰我！"',
    source: '《花镜》《中国植物志》',
    voiceText: '含羞草，豆科含羞草属草本植物，叶片受触碰后会迅速合拢下垂，是一种具有快速运动能力的神奇植物。'
  },
  {
    id: 'plant_002',
    name: '向日葵',
    alias: '太阳花、朝阳花',
    category: 'plant',
    tags: ['草本植物', '向阳', '食用油'],
    emoji: '🌻',
    cover: '/images/plants/sunflower.png',
    summary: '永远追着太阳转的阳光使者，一颗向日葵花盘上能长出上千颗葵花籽。',
    description: '向日葵是菊科向日葵属一年生草本植物，原产北美洲。它的花盘直径可达30厘米以上，由上千朵小花组成——你以为的"花瓣"其实是边花，中间密密麻麻的才是管状花。向日葵幼株确实会追着太阳转，但成熟后就固定朝东了。',
    habitat: '温带和亚热带地区，喜阳光充足',
    diet: '光合作用自养，需大量水和阳光',
    lifespan: '3-4个月（一年生）',
    conservationStatus: '无危',
    growthStages: [
      {
        stage: '种子期',
        age: '播种后5-10天',
        description: '葵花籽是经典的零食！种在土里5-10天发芽，胚根先伸出，然后破土而出。',
        icon: '🫘',
        image: '/images/growth/sunflower-1.png'
      },
      {
        stage: '幼苗期',
        age: '2-4周',
        description: '长出第一对真叶，这时候的向日葵幼苗会每天跟着太阳从东转到西——这叫向光性。',
        icon: '🌱',
        image: '/images/growth/sunflower-2.png'
      },
      {
        stage: '现蕾期',
        age: '5-8周',
        description: '茎秆长高到1-2米，顶端出现花蕾。花蕾也会跟着太阳转，像在找光。',
        icon: '🌿',
        image: '/images/growth/sunflower-3.png'
      },
      {
        stage: '盛花期',
        age: '8-12周',
        description: '花盘完全展开，露出上千朵管状小花。花盘不再转动，固定朝东以吸引更多传粉者。',
        icon: '🌻',
        image: '/images/growth/sunflower-4.png'
      }
    ],
    funFacts: [
      '向日葵花盘上的管状花排列遵循斐波那契数列——21条顺时针螺旋和34条逆时针螺旋，这是数学之美！',
      '向日葵只在年轻时跟着太阳转，成熟后花盘固定朝东，因为朝东升温更快，能吸引更多蜜蜂来传粉。',
      '一颗向日葵花盘上能长出1000-2000颗葵花籽，每个"格子"里都是一朵小花变成的一颗种子。'
    ],
    stories: '向日葵的原产地在美洲，16世纪才传入欧洲。荷兰画家梵高画了一系列向日葵油画，成为世界名画。在中国，向日葵象征着忠诚和阳光——"葵心向阳"就是对忠诚最好的比喻。向日葵还是俄罗斯的国花，乌克兰的国花也是向日葵，在俄语中向日葵叫"подсолнух"，意思是"太阳下面的花"。',
    source: '《中国植物志》《梵高传》',
    voiceText: '向日葵，菊科向日葵属一年生草本植物，花盘由上千朵小花组成，幼株会随太阳转动，原产北美洲。'
  },
  {
    id: 'plant_003',
    name: '捕蝇草',
    alias: '维纳斯捕蝇草、食虫草',
    category: 'plant',
    tags: ['食虫植物', '湿地', '猎手'],
    emoji: '🪴',
    cover: '/images/plants/venus.png',
    summary: '植物界的"猎手"，叶片像陷阱一样在0.1秒内合拢捕捉昆虫，是城市孩子最着迷的食肉植物。',
    description: '捕蝇草是茅膏菜科捕蝇草属多年生草本植物，原产美国北卡罗来纳州和南卡罗来纳州的沿海沼泽。它的叶片特化为带有触毛的"捕虫夹"，当昆虫触碰两次触毛后，叶片会在0.1秒内合拢，将猎物困住并慢慢消化。',
    habitat: '沿海平原沼泽、酸性湿地',
    diet: '昆虫、蜘蛛等小型节肢动物（补充营养）',
    lifespan: '20-30年',
    conservationStatus: '易危',
    growthStages: [
      {
        stage: '种子期',
        age: '播种后2-4周',
        description: '捕蝇草的种子像黑色的小芝麻，非常细小。播种后2-4周发芽，需要湿润的酸性环境。',
        icon: '🫘',
        image: '/images/growth/venus-1.png'
      },
      {
        stage: '幼苗期',
        age: '1-6个月',
        description: '长出第一片"捕虫叶"，但还很娇小，只能困住极小的昆虫。每片叶只能开合3-4次。',
        icon: '🌱',
        image: '/images/growth/venus-2.png'
      },
      {
        stage: '成长期',
        age: '6个月-2年',
        description: '叶片逐渐变大，捕虫夹的灵敏度提高，开始能捕捉苍蝇等较大昆虫。',
        icon: '🌿',
        image: '/images/growth/venus-3.png'
      },
      {
        stage: '成熟期',
        age: '2年以上',
        description: '长出白色小花，叶片展开可达3-5厘米，是湿地生态系统中的顶级"植物猎手"。',
        icon: '🌸',
        image: '/images/growth/venus-4.png'
      }
    ],
    funFacts: [
      '捕蝇草数数！昆虫必须触碰两根触毛且间隔不超过20秒，叶片才会合拢——这样就不会被雨滴或落叶误触发了。',
      '捕蝇草的合拢速度只有0.1秒，是植物界最快的运动之一，靠的是叶片细胞的突然膨胀。',
      '捕蝇草消化一只苍蝇需要5-12天，消化完后叶片重新打开，空壳被风吹走，准备下一次捕猎。'
    ],
    stories: '捕蝇草的英文名叫"Venus Flytrap"（维纳斯捕蝇草），因为它的捕虫夹像维纳斯女神的双眼。达尔文曾称捕蝇草为"世界上最奇妙的植物"。1875年，达尔文专门写了一本《食虫植物》来研究它。在北卡罗来纳州，捕蝇草是州级保护植物，盗挖野生捕蝇草是违法的。',
    source: '达尔文《食虫植物》《中国植物志》',
    voiceText: '捕蝇草，茅膏菜科捕蝇草属食虫植物，叶片特化为捕虫夹，可在0.1秒内合拢捕捉昆虫，原产美国东南部。'
  },
  {
    id: 'plant_004',
    name: '银杏',
    alias: '白果树、公孙树',
    category: 'plant',
    tags: ['乔木', '活化石', '秋叶'],
    emoji: '🍂',
    cover: '/images/plants/ginkgo.png',
    summary: '与恐龙同时代的"活化石"，秋天满树金黄，是城市里最古老的行道树。',
    description: '银杏是银杏科银杏属落叶乔木，是现存最古老的裸子植物，被称为"活化石"。它在地球上存在了2.7亿年，与恐龙同时代，却比恐龙活得更久。银杏树可以长到40米高，秋天叶片变成灿烂的金黄色。',
    habitat: '温带地区，耐寒耐旱',
    diet: '光合作用自养，适应性强',
    lifespan: '可达1000年以上',
    conservationStatus: '野生濒危，栽培普遍',
    growthStages: [
      {
        stage: '种子期',
        age: '播种后1-2个月',
        description: '银杏的种子叫"白果"，外层有臭臭的肉质种皮。播种后1-2个月发芽，需要耐心等待。',
        icon: '🫘',
        image: '/images/growth/ginkgo-1.png'
      },
      {
        stage: '幼苗期',
        age: '1-5年',
        description: '幼树生长缓慢，一年只长几十厘米。银杏被称为"公孙树"——爷爷种树，孙子才能吃到果子。',
        icon: '🌱',
        image: '/images/growth/ginkgo-2.png'
      },
      {
        stage: '青年期',
        age: '5-20年',
        description: '开始加速生长，树形逐渐形成。银杏是雌雄异株，要20年左右才能分辨公母。',
        icon: '🌿',
        image: '/images/growth/ginkgo-3.png'
      },
      {
        stage: '成年期',
        age: '20年以上',
        description: '树高可达20-40米，秋天满树金黄。雌树结出白果，可以活上千年，是最长寿的树种之一。',
        icon: '🌳',
        image: '/images/growth/ginkgo-4.png'
      }
    ],
    funFacts: [
      '银杏是2.7亿年前的"活化石"，当它出现的时候，恐龙还没统治地球呢！',
      '银杏叶的扇形是独一无二的，世界上没有任何其他树叶长成这样，所以秋天你一眼就能认出它。',
      '银杏雌树结的白果虽然有臭味，但烤熟后很好吃（不能多吃，微毒）。古人说"公孙树"是因为种下后要等孙子辈才能吃果。'
    ],
    stories: '银杏在中国文化中象征长寿和坚韧。宋代欧阳修写道："鸭脚生江南，名实未相浮。"（鸭脚是银杏叶的古称）在日本，银杏被称为"银杏"（いちょう），是东京都的都树。1945年广岛原子弹爆炸后，距离爆心仅1公里的几棵银杏居然存活了下来，第二年还发了新芽，银杏"活化石"的韧性名不虚传。',
    source: '《中国植物志》《本草纲目》',
    voiceText: '银杏，银杏科银杏属落叶乔木，被称为活化石，在地球上存在了2点7亿年，是现存最古老的裸子植物。'
  },
  {
    id: 'plant_005',
    name: '猪笼草',
    alias: '猴水瓶、猪仔笼',
    category: 'plant',
    tags: ['食虫植物', '热带', '陷阱'],
    emoji: '🍹',
    cover: '/images/plants/nepenthes.png',
    summary: '挂着一个个"小水瓶"的食虫植物，瓶中装着消化液，能溶解掉掉进去的昆虫。',
    description: '猪笼草是猪笼草科猪笼草属植物的统称，全球已知约170种，主要分布在东南亚热带地区。它们的叶片末端特化成瓶状的"捕虫笼"，笼口有光滑的唇，笼内有消化液。昆虫被蜜汁吸引，滑落笼中后无法逃脱，被慢慢消化吸收。',
    habitat: '热带雨林、山地云雾林',
    diet: '昆虫等小型节肢动物（补充氮素）',
    lifespan: '多年生，可活10-20年',
    conservationStatus: '部分物种濒危',
    growthStages: [
      {
        stage: '种子期',
        age: '播种后4-8周',
        description: '猪笼草的种子极细小如灰尘，随风飘散。需要潮湿温暖的环境才能发芽。',
        icon: '🫘',
        image: '/images/growth/nepenthes-1.png'
      },
      {
        stage: '幼苗期',
        age: '6个月-1年',
        description: '长出第一片叶子和微型捕虫笼，只有指甲盖大小，能捕捉蚂蚁等微小昆虫。',
        icon: '🌱',
        image: '/images/growth/nepenthes-2.png'
      },
      {
        stage: '成长期',
        age: '1-3年',
        description: '藤蔓开始攀爬，捕虫笼逐渐变大，不同位置的笼子形状也不同——下面的矮胖，上面的细长。',
        icon: '🌿',
        image: '/images/growth/nepenthes-3.png'
      },
      {
        stage: '成熟期',
        age: '3年以上',
        description: '藤蔓可长达数米，最大的捕虫笼可达30厘米，有些种类甚至能捕到老鼠和蜥蜴！',
        icon: '🌸',
        image: '/images/growth/nepenthes-4.png'
      }
    ],
    funFacts: [
      '猪笼草的捕虫笼里最多能装2升消化液，有些大品种的笼子甚至能捉住老鼠！',
      '猪笼草的笼盖其实不能动，它的作用是挡雨——不然消化液会被雨水稀释。',
      '有些树蛙把猪笼草当"公寓"住，在笼子里产卵。蛙卵在消化液中不会被溶解，这叫"共生"。'
    ],
    stories: '猪笼草在东南亚被称为"猴水瓶"，因为猴子会打开笼盖喝里面的水。在中国南方，人们叫它"猪仔笼"，因为它的捕虫笼像装猪仔的笼子。达尔文对猪笼草也非常着迷，他在《食虫植物》一书中详细描述了猪笼草的捕虫机制。在婆罗洲，有一种猪笼草叫"莱佛士猪笼草"，它的笼子可以容纳350毫升液体，是名副其实的"植物水壶"。',
    source: '达尔文《食虫植物》《中国植物志》',
    voiceText: '猪笼草，猪笼草科猪笼草属食虫植物，叶片末端特化为瓶状捕虫笼，内含消化液，主要分布在东南亚热带地区。'
  }
]

// 分类标签
const categories = [
  { id: 'all', name: '全部', icon: '🌐' },
  { id: 'animal', name: '动物', icon: '🐾' },
  { id: 'plant', name: '植物', icon: '🌿' },
  { id: 'rare', name: '珍稀', icon: '💎' },
  { id: 'carnivorous', name: '食虫', icon: '🪤' },
  { id: 'insect', name: '昆虫', icon: '🦋' }
]

// 热门搜索词
const hotKeywords = [
  '穿山甲', '萤火虫', '含羞草', '捕蝇草', '大熊猫',
  '银杏', '向日葵', '变色龙', '猪笼草', '中华鲟',
  '森林', '湿地', '食虫', '活化石', '昆虫',
  '达芬奇', '达尔文', '本草纲目', '囊萤映雪'
]

// 获取所有动植物数据
function getAllData() {
  return [...animals, ...plants]
}

// 根据ID获取详情
function getDataById(id) {
  return getAllData().find(item => item.id === id)
}

// 根据分类获取数据
function getDataByCategory(category) {
  if (category === 'all') return getAllData()
  if (category === 'rare') return getAllData().filter(item => item.conservationStatus === '极危' || item.conservationStatus === '濒危')
  if (category === 'carnivorous') return getAllData().filter(item => item.tags.includes('食虫植物'))
  if (category === 'insect') return getAllData().filter(item => item.tags.includes('昆虫'))
  return getAllData().filter(item => item.category === category)
}

// 全字段搜索（名称、别名、标签、简介、描述、趣味知识、典故、栖息地、饮食、保护等级、生长过程）
function searchData(keyword) {
  if (!keyword) return []
  const kw = keyword.toLowerCase()
  return getAllData().filter(item => {
    // 基础字段
    if (item.name.toLowerCase().includes(kw)) return true
    if (item.alias.toLowerCase().includes(kw)) return true
    if (item.summary.toLowerCase().includes(kw)) return true
    if (item.description.toLowerCase().includes(kw)) return true
    if (item.habitat.toLowerCase().includes(kw)) return true
    if (item.diet.toLowerCase().includes(kw)) return true
    if (item.conservationStatus.toLowerCase().includes(kw)) return true
    if (item.tags.some(tag => tag.toLowerCase().includes(kw))) return true
    // 趣味知识
    if (item.funFacts && item.funFacts.some(f => f.toLowerCase().includes(kw))) return true
    // 知识典故
    if (item.stories && item.stories.toLowerCase().includes(kw)) return true
    // 生长过程
    if (item.growthStages && item.growthStages.some(gs => gs.description.toLowerCase().includes(kw))) return true
    return false
  })
}

// 搜索并返回匹配字段信息（用于实时搜索高亮展示）
function searchWithFields(keyword) {
  if (!keyword) return []
  const kw = keyword.toLowerCase()
  const results = []
  getAllData().forEach(item => {
    const matchFields = []
    if (item.name.toLowerCase().includes(kw)) matchFields.push({ field: '名称', text: item.name })
    if (item.alias.toLowerCase().includes(kw)) matchFields.push({ field: '别名', text: item.alias })
    if (item.tags.some(t => t.toLowerCase().includes(kw))) matchFields.push({ field: '标签', text: item.tags.filter(t => t.toLowerCase().includes(kw)).join('、') })
    if (item.summary.toLowerCase().includes(kw)) matchFields.push({ field: '简介', text: item.summary })
    if (item.description.toLowerCase().includes(kw)) matchFields.push({ field: '详细描述', text: item.description })
    if (item.habitat.toLowerCase().includes(kw)) matchFields.push({ field: '栖息地', text: item.habitat })
    if (item.diet.toLowerCase().includes(kw)) matchFields.push({ field: '饮食', text: item.diet })
    if (item.conservationStatus.toLowerCase().includes(kw)) matchFields.push({ field: '保护等级', text: item.conservationStatus })
    if (item.funFacts && item.funFacts.some(f => f.toLowerCase().includes(kw))) {
      matchFields.push({ field: '趣味知识', text: item.funFacts.filter(f => f.toLowerCase().includes(kw)).join('；') })
    }
    if (item.stories && item.stories.toLowerCase().includes(kw)) matchFields.push({ field: '知识典故', text: item.stories })
    if (item.growthStages) {
      item.growthStages.forEach(gs => {
        if (gs.description.toLowerCase().includes(kw)) {
          matchFields.push({ field: '生长过程', text: gs.description })
        }
      })
    }
    if (matchFields.length > 0) {
      results.push({
        ...item,
        matchFields,
        matchCount: matchFields.length
      })
    }
  })
  results.sort((a, b) => b.matchCount - a.matchCount)
  return results
}

module.exports = {
  animals,
  plants,
  categories,
  hotKeywords,
  getAllData,
  getDataById,
  getDataByCategory,
  searchData,
  searchWithFields
}
