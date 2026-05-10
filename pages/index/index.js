// 首页 - 搜索与热门卡片列表（增强版：实时搜索、搜索历史、全字段匹配）
const { getAllData, getDataByCategory, categories, hotKeywords, searchData } = require('../../utils/data')
const { formatNumber, getStatusColor, generateViews, generateLikes } = require('../../utils/util')

// 搜索历史本地存储键
const SEARCH_HISTORY_KEY = 'nature_search_history'
const MAX_HISTORY = 15

Page({
  data: {
    // 搜索相关
    searchValue: '',
    isSearchFocused: false,
    showSearchDropdown: false,
    searchResults: [],        // 实时搜索下拉结果
    searchResultCards: [],     // 搜索结果卡片（替换卡片列表）
    isSearching: false,        // 是否处于搜索结果视图

    // 搜索历史
    searchHistory: [],

    // 分类标签
    categories: categories,
    currentCategory: 'all',

    // 数据列表
    cardList: [],
    displayList: [],

    // 热门搜索
    hotKeywords: hotKeywords,

    // 下拉刷新
    isRefreshing: false,

    // 动画
    showContent: false,

    // 语音搜索状态
    isRecording: false,

    // 系统信息
    statusBarHeight: 0,
    navBarHeight: 44
  },

  onLoad() {
    const app = getApp()
    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      navBarHeight: app.globalData.navBarHeight
    })
    this.loadSearchHistory()
    this.initData()
  },

  onShow() {
    setTimeout(() => {
      this.setData({ showContent: true })
    }, 100)
  },

  onPullDownRefresh() {
    this.setData({ isRefreshing: true })
    setTimeout(() => {
      this.initData()
      this.setData({ isRefreshing: false })
      wx.stopPullDownRefresh()
      wx.showToast({ title: '刷新成功', icon: 'success', duration: 1000 })
    }, 800)
  },

  // ========== 搜索历史管理 ==========
  loadSearchHistory() {
    try {
      const history = wx.getStorageSync(SEARCH_HISTORY_KEY) || []
      this.setData({ searchHistory: history })
    } catch (e) {
      this.setData({ searchHistory: [] })
    }
  },

  addSearchHistory(keyword) {
    if (!keyword || !keyword.trim()) return
    let history = this.data.searchHistory.filter(h => h !== keyword.trim())
    history.unshift(keyword.trim())
    if (history.length > MAX_HISTORY) history = history.slice(0, MAX_HISTORY)
    this.setData({ searchHistory: history })
    try {
      wx.setStorageSync(SEARCH_HISTORY_KEY, history)
    } catch (e) {}
  },

  removeSearchHistory(e) {
    const keyword = e.currentTarget.dataset.keyword
    let history = this.data.searchHistory.filter(h => h !== keyword)
    this.setData({ searchHistory: history })
    try {
      wx.setStorageSync(SEARCH_HISTORY_KEY, history)
    } catch (e) {}
  },

  clearSearchHistory() {
    this.setData({ searchHistory: [] })
    try {
      wx.removeStorageSync(SEARCH_HISTORY_KEY)
    } catch (e) {}
  },

  // ========== 初始化数据 ==========
  initData() {
    const list = getAllData().map(item => ({
      ...item,
      views: generateViews(),
      likeCount: generateLikes(),
      statusColor: getStatusColor(item.conservationStatus)
    }))
    this.setData({
      cardList: list,
      displayList: list
    })
  },

  // ========== 实时搜索核心 ==========
  onSearchFocus() {
    this.setData({
      isSearchFocused: true,
      showSearchDropdown: true
    })
    // 无输入时显示历史+热门
    if (!this.data.searchValue.trim()) {
      this.setData({ searchResults: [] })
    }
  },

  onSearchBlur() {
    // 延迟关闭下拉，允许点击事件触发
    setTimeout(() => {
      this.setData({
        isSearchFocused: false,
        showSearchDropdown: false
      })
    }, 200)
  },

  // 实时搜索输入（核心：每次输入都触发搜索）
  onSearchInput(e) {
    const value = e.detail.value
    this.setData({ searchValue: value })

    if (!value.trim()) {
      // 清空输入：显示历史+热门
      this.setData({
        searchResults: [],
        showSearchDropdown: true,
        isSearching: false,
        displayList: this.data.cardList
      })
      return
    }

    // 执行全字段实时搜索
    const kw = value.trim().toLowerCase()
    const results = this.searchAllFields(kw)

    this.setData({
      searchResults: results,
      showSearchDropdown: true
    })
  },

  // 全字段搜索（名称、别名、标签、简介、描述、趣味知识、典故、栖息地、饮食、保护等级、生长过程）
  searchAllFields(keyword) {
    const results = []
    getAllData().forEach(item => {
      const matchFields = []
      if (item.name.toLowerCase().includes(keyword)) matchFields.push({ field: '名称', text: item.name })
      if (item.alias.toLowerCase().includes(keyword)) matchFields.push({ field: '别名', text: item.alias })
      if (item.tags.some(t => t.toLowerCase().includes(keyword))) matchFields.push({ field: '标签', text: item.tags.filter(t => t.toLowerCase().includes(keyword)).join('、') })
      if (item.summary.toLowerCase().includes(keyword)) matchFields.push({ field: '简介', text: item.summary })
      if (item.description.toLowerCase().includes(keyword)) matchFields.push({ field: '详细描述', text: item.description })
      if (item.habitat.toLowerCase().includes(keyword)) matchFields.push({ field: '栖息地', text: item.habitat })
      if (item.diet.toLowerCase().includes(keyword)) matchFields.push({ field: '饮食', text: item.diet })
      if (item.conservationStatus.toLowerCase().includes(keyword)) matchFields.push({ field: '保护等级', text: item.conservationStatus })
      if (item.funFacts && item.funFacts.some(f => f.toLowerCase().includes(keyword))) {
        matchFields.push({ field: '趣味知识', text: item.funFacts.filter(f => f.toLowerCase().includes(keyword)).join('；') })
      }
      if (item.stories && item.stories.toLowerCase().includes(keyword)) matchFields.push({ field: '知识典故', text: item.stories })
      if (item.growthStages) {
        item.growthStages.forEach(gs => {
          if (gs.description.toLowerCase().includes(keyword)) {
            matchFields.push({ field: '生长过程', text: gs.description })
          }
        })
      }

      if (matchFields.length > 0) {
        results.push({
          ...item,
          statusColor: getStatusColor(item.conservationStatus),
          matchFields,
          matchCount: matchFields.length
        })
      }
    })

    // 按匹配字段数量排序
    results.sort((a, b) => b.matchCount - a.matchCount)
    return results
  },

  // 确认搜索（回车或点击搜索按钮）
  onSearchConfirm() {
    const { searchValue } = this.data
    if (!searchValue.trim()) return

    this.addSearchHistory(searchValue)

    // 显示搜索结果卡片视图
    const results = this.searchAllFields(searchValue.trim().toLowerCase())
    this.setData({
      displayList: results,
      isSearching: true,
      showSearchDropdown: false
    })
  },

  // 清除搜索
  onSearchClear() {
    this.setData({
      searchValue: '',
      searchResults: [],
      isSearching: false,
      displayList: this.data.cardList,
      showSearchDropdown: false
    })
  },

  // 下拉面板点击搜索建议
  onDropdownResultTap(e) {
    const id = e.currentTarget.dataset.id
    const item = this.data.searchResults.find(r => r.id === id)
    if (item) {
      this.addSearchHistory(item.name)
    }
    this.setData({ showSearchDropdown: false })
    this.goToDetail(e)
  },

  // 点击历史记录搜索
  onHistoryTap(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ searchValue: keyword })
    this.onSearchConfirm()
  },

  // 点击热门标签
  onHotKeywordTap(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ searchValue: keyword })
    this.onSearchConfirm()
  },

  // ========== 语音搜索 ==========
  onVoiceSearch() {
    if (this.data.isRecording) {
      this.setData({ isRecording: false })
      wx.stopRecord()
      return
    }

    this.setData({ isRecording: true })

    wx.authorize({
      scope: 'scope.record',
      success: () => {
        wx.showToast({ title: '正在聆听...', icon: 'none', duration: 5000 })

        // 使用微信录音 + 语音识别插件
        // 实际项目中接入微信同声传译插件或第三方语音识别API
        const recorderManager = wx.getRecorderManager()
        recorderManager.start({ format: 'mp3', duration: 5000 })

        recorderManager.onStop((res) => {
          this.setData({ isRecording: false })
          wx.showLoading({ title: '识别中...' })

          // 模拟语音识别结果
          setTimeout(() => {
            wx.hideLoading()
            const mockResults = ['含羞草', '萤火虫', '大熊猫', '银杏', '捕蝇草', '穿山甲']
            const recognized = mockResults[Math.floor(Math.random() * mockResults.length)]

            wx.showModal({
              title: '🎤 语音识别结果',
              content: `检测到："${recognized}"`,
              confirmText: '搜索',
              confirmColor: '#07C160',
              success: (res) => {
                if (res.confirm) {
                  this.setData({ searchValue: recognized })
                  this.onSearchConfirm()
                }
              }
            })
          }, 1000)
        })

        recorderManager.onError(() => {
          this.setData({ isRecording: false })
          wx.showToast({ title: '语音识别失败', icon: 'none' })
        })

        // 5秒后自动停止
        setTimeout(() => {
          if (this.data.isRecording) {
            recorderManager.stop()
          }
        }, 5000)
      },
      fail: () => {
        this.setData({ isRecording: false })
        wx.showModal({
          title: '需要麦克风权限',
          content: '请允许使用麦克风以启用语音搜索',
          confirmText: '去设置',
          success: (res) => {
            if (res.confirm) wx.openSetting()
          }
        })
      }
    })
  },

  // ========== 图片搜索 ==========
  onImageSearch() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: () => {
        wx.showLoading({ title: '正在识别...' })
        // 实际项目中调用图片识别API（如腾讯云图像识别）
        setTimeout(() => {
          wx.hideLoading()
          const allItems = getAllData()
          const recognized = allItems[Math.floor(Math.random() * allItems.length)]
          const similarity = Math.floor(Math.random() * 15 + 85)

          wx.showModal({
            title: `📷 图片识别结果`,
            content: `${recognized.emoji} ${recognized.name}（${recognized.alias}）\n相似度 ${similarity}%\n\n${recognized.summary}`,
            confirmText: '查看详情',
            confirmColor: '#07C160',
            success: (res) => {
              if (res.confirm) {
                this.goToDetail({ currentTarget: { dataset: { id: recognized.id } } })
              }
            }
          })
        }, 1500)
      }
    })
  },

  // ========== 分类切换 ==========
  onCategoryTap(e) {
    const categoryId = e.currentTarget.dataset.id
    const filtered = getDataByCategory(categoryId).map(item => ({
      ...item,
      views: generateViews(),
      likeCount: generateLikes(),
      statusColor: getStatusColor(item.conservationStatus)
    }))
    this.setData({
      currentCategory: categoryId,
      displayList: filtered,
      isSearching: false
    })
  },

  // ========== 跳转详情 ==========
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  // ========== 分享 ==========
  onShareAppMessage() {
    return {
      title: '动植物百科 - 发现自然的奇妙',
      path: '/pages/index/index'
    }
  }
})
