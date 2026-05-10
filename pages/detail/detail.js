// 详情页 - 词汇详情、生长过程、语音释义、出处、点赞
const { getDataById } = require('../../utils/data')
const { formatNumber, getStatusColor, isLiked, toggleLike } = require('../../utils/util')

Page({
  data: {
    // 详情数据
    detail: null,

    // UI状态
    isLiked: false,
    likeCount: 0,
    isPlayingVoice: false,
    showFullStory: false,
    currentGrowthStage: 0,

    // 动画
    showPage: false,

    // 系统信息
    statusBarHeight: 0,

    // 生长过程自动播放
    growthAutoPlay: false,
    growthTimer: null
  },

  onLoad(options) {
    const app = getApp()
    this.setData({
      statusBarHeight: app.globalData.statusBarHeight
    })

    if (options.id) {
      this.loadDetail(options.id)
    }
  },

  onUnload() {
    if (this.data.growthTimer) {
      clearInterval(this.data.growthTimer)
    }
  },

  // 加载详情数据
  loadDetail(id) {
    const data = getDataById(id)
    if (!data) {
      wx.showToast({ title: '内容不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1500)
      return
    }

    const liked = isLiked(id)
    const likeCount = Math.floor(Math.random() * 3000) + 500

    // 设置导航栏标题
    wx.setNavigationBarTitle({ title: data.name })

    this.setData({
      detail: data,
      isLiked: liked,
      likeCount: likeCount
    })

    // 延迟显示动画
    setTimeout(() => {
      this.setData({ showPage: true })
    }, 100)
  },

  // 返回
  goBack() {
    wx.navigateBack({
      fail: () => {
        wx.switchTab({ url: '/pages/index/index' })
      }
    })
  },

  // 点赞
  onLike() {
    const id = this.data.detail.id
    const liked = toggleLike(id)
    this.setData({
      isLiked: liked,
      likeCount: liked ? this.data.likeCount + 1 : this.data.likeCount - 1
    })

    if (liked) {
      wx.vibrateShort({ type: 'light' })
    }
  },

  // 语音释义
  onPlayVoice() {
    if (this.data.isPlayingVoice) return

    this.setData({ isPlayingVoice: true })
    wx.vibrateShort({ type: 'light' })

    // 使用微信内置TTS或第三方API
    wx.showToast({
      title: '🔊 正在朗读...',
      icon: 'none',
      duration: 3000
    })

    // 模拟播放结束
    setTimeout(() => {
      this.setData({ isPlayingVoice: false })
    }, 3000)
  },

  // 展开/收起典故
  toggleStory() {
    this.setData({ showFullStory: !this.data.showFullStory })
  },

  // 生长阶段切换
  onGrowthStageTap(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ currentGrowthStage: index })
  },

  // 自动播放生长过程
  onGrowthAutoPlay() {
    if (this.data.growthAutoPlay) {
      this.setData({ growthAutoPlay: false })
      if (this.data.growthTimer) {
        clearInterval(this.data.growthTimer)
        this.setData({ growthTimer: null })
      }
      return
    }

    this.setData({ growthAutoPlay: true })
    const timer = setInterval(() => {
      const next = (this.data.currentGrowthStage + 1) % this.data.detail.growthStages.length
      this.setData({ currentGrowthStage: next })
    }, 2000)

    this.setData({ growthTimer: timer })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: `${this.data.detail.name} - 动植物百科`,
      path: `/pages/detail/detail?id=${this.data.detail.id}`
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: `${this.data.detail.name} - 动植物百科`,
      query: `id=${this.data.detail.id}`
    }
  },

  // 趣味知识展开
  onFunFactTap(e) {
    const index = e.currentTarget.dataset.index
    const detail = this.data.detail
    wx.showModal({
      title: `💡 趣味知识 #${index + 1}`,
      content: detail.funFacts[index],
      showCancel: false,
      confirmText: '知道了',
      confirmColor: '#07C160'
    })
  }
})
