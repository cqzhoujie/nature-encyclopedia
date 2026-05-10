// 发现页 - 分类浏览、趣味知识推荐
const { getAllData, searchData, hotKeywords } = require('../../utils/data')
const { getStatusColor } = require('../../utils/util')

Page({
  data: {
    // 搜索
    searchValue: '',
    searchResults: [],
    isSearching: false,

    // 热门搜索
    hotKeywords: hotKeywords,

    // 推荐专题
    topics: [
      {
        id: 'topic_1',
        title: '城市小孩不知道的夜间精灵',
        subtitle: '萤火虫、猫头鹰、夜来香...夜晚的大自然同样精彩',
        icon: '🌙',
        color: '#4A6CF7',
        items: ['animal_002']
      },
      {
        id: 'topic_2',
        title: '会"吃肉"的植物们',
        subtitle: '捕蝇草、猪笼草...植物也能当猎手',
        icon: '🪤',
        color: '#E34D59',
        items: ['plant_003', 'plant_005']
      },
      {
        id: 'topic_3',
        title: '古诗词里的动植物',
        subtitle: '从"囊萤映雪"到"葵心向阳"，古人的自然课',
        icon: '📜',
        color: '#ED7B2F',
        items: ['animal_002', 'plant_002', 'plant_004']
      },
      {
        id: 'topic_4',
        title: '和恐龙同时代的活化石',
        subtitle: '银杏、中华鲟...它们比恐龙还长寿',
        icon: '🦕',
        color: '#2BA471',
        items: ['plant_004', 'animal_003']
      }
    ],

    // 知识卡片
    knowledgeCards: [
      {
        question: '为什么城市里看不到萤火虫了？',
        answer: '城市光污染让萤火虫无法用闪光找到伴侣，加上农药和湿地消失，萤火虫正从城市中消失。',
        icon: '✨'
      },
      {
        question: '含羞草真的会"害羞"吗？',
        answer: '不是害羞！它是用合拢叶子来保护自己，让食草动物以为它是枯叶。频繁触碰它还会"累"，反应变慢。',
        icon: '🌿'
      },
      {
        question: '银杏为什么叫"公孙树"？',
        answer: '因为银杏从种下到结果要20多年，爷爷种树，到孙子辈才能吃到白果。所以叫"公孙树"。',
        icon: '🍂'
      },
      {
        question: '大熊猫为什么只吃竹子？',
        answer: '大熊猫的祖先是食肉动物，但因为环境变化找不到足够的肉，就改吃竹子了。它的消化系统还是食肉动物的，所以吸收率很低，必须不停地吃！',
        icon: '🐼'
      }
    ]
  },

  onLoad() {},

  // 搜索
  onSearchInput(e) {
    this.setData({ searchValue: e.detail.value })
    if (!e.detail.value.trim()) {
      this.setData({ searchResults: [], isSearching: false })
      return
    }
    this.doSearch(e.detail.value)
  },

  doSearch(keyword) {
    const results = searchData(keyword).map(item => ({
      ...item,
      statusColor: getStatusColor(item.conservationStatus)
    }))
    this.setData({
      searchResults: results,
      isSearching: true
    })
  },

  onSearchClear() {
    this.setData({ searchValue: '', searchResults: [], isSearching: false })
  },

  // 点击热门标签
  onHotKeywordTap(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ searchValue: keyword })
    this.doSearch(keyword)
  },

  // 跳转详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  // 查看专题
  goToTopic(e) {
    const topic = e.currentTarget.dataset.topic
    if (topic.items && topic.items.length > 0) {
      wx.navigateTo({
        url: `/pages/detail/detail?id=${topic.items[0]}`
      })
    }
  },

  // 展开知识卡片
  onKnowledgeCardTap(e) {
    const card = e.currentTarget.dataset.card
    wx.showModal({
      title: card.question,
      content: card.answer,
      showCancel: false,
      confirmText: '原来如此！',
      confirmColor: '#07C160'
    })
  }
})
