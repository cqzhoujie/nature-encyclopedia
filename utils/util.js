// 工具函数模块

/**
 * 防抖函数
 */
function debounce(fn, delay = 300) {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 节流函数
 */
function throttle(fn, delay = 300) {
  let last = 0
  return function (...args) {
    const now = Date.now()
    if (now - last >= delay) {
      last = now
      fn.apply(this, args)
    }
  }
}

/**
 * 格式化数字（如点赞数）
 */
function formatNumber(num) {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return String(num)
}

/**
 * 获取保护等级对应的颜色
 */
function getStatusColor(status) {
  const colorMap = {
    '极危': '#E34D59',
    '濒危': '#ED7B2F',
    '易危': '#E6A23C',
    '近危': '#7EB050',
    '无危': '#2BA471',
    '野生濒危，栽培普遍': '#E6A23C',
    '部分物种濒危': '#ED7B2F'
  }
  return colorMap[status] || '#999999'
}

/**
 * 语音朗读
 */
function speak(text, callback) {
  const plugin = wx.getPlugin ? null : null
  // 使用微信内置 TTS
  wx.showToast({
    title: '正在朗读...',
    icon: 'none',
    duration: 1500
  })

  // 模拟语音播放（实际项目中应接入微信TTS插件或第三方API）
  if (callback) {
    setTimeout(() => {
      callback && callback()
    }, 2000)
  }
}

/**
 * 图片搜索（模拟）
 */
function imageSearch(callback) {
  wx.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success(res) {
      const tempFilePath = res.tempFilePaths[0]
      if (callback) {
        // 实际项目中应调用图片识别API
        callback({
          success: true,
          path: tempFilePath,
          message: '图片已上传，正在识别中...'
        })
      }
    },
    fail() {
      if (callback) {
        callback({ success: false })
      }
    }
  })
}

/**
 * 语音识别
 */
function voiceSearch(callback) {
  const plugin = wx.getRecorderManager()
  plugin.onStart(() => {
    wx.showLoading({ title: '正在聆听...' })
  })
  plugin.onStop((res) => {
    wx.hideLoading()
    // 实际项目中应调用语音识别API
    if (callback) {
      callback({
        success: true,
        tempFilePath: res.tempFilePath,
        duration: res.duration
      })
    }
  })
  plugin.onError(() => {
    wx.hideLoading()
    if (callback) {
      callback({ success: false })
    }
  })

  wx.showModal({
    title: '语音搜索',
    content: '请说出你想搜索的动植物名称',
    confirmText: '开始',
    success(res) {
      if (res.confirm) {
        plugin.start({
          format: 'mp3',
          duration: 5000
        })
        setTimeout(() => {
          plugin.stop()
        }, 5000)
      }
    }
  })
}

/**
 * 点赞管理（本地存储）
 */
const LIKE_STORAGE_KEY = 'nature_encyclopedia_likes'

function getLikes() {
  try {
    return wx.getStorageSync(LIKE_STORAGE_KEY) || {}
  } catch (e) {
    return {}
  }
}

function toggleLike(id) {
  const likes = getLikes()
  likes[id] = !likes[id]
  try {
    wx.setStorageSync(LIKE_STORAGE_KEY, likes)
  } catch (e) {}
  return likes[id]
}

function isLiked(id) {
  const likes = getLikes()
  return !!likes[id]
}

/**
 * 生成随机浏览量
 */
function generateViews() {
  return Math.floor(Math.random() * 50000) + 1000
}

/**
 * 生成随机点赞数
 */
function generateLikes() {
  return Math.floor(Math.random() * 5000) + 100
}

module.exports = {
  debounce,
  throttle,
  formatNumber,
  getStatusColor,
  speak,
  imageSearch,
  voiceSearch,
  getLikes,
  toggleLike,
  isLiked,
  generateViews,
  generateLikes
}
