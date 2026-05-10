// 工具函数模块

/**
 * 防抖函数
 */
function debounce(fn, delay = 300) {
  let timer = null
  return function () {
    const args = arguments
    const that = this
    if (timer) clearTimeout(timer)
    timer = setTimeout(function () {
      fn.apply(that, args)
    }, delay)
  }
}

/**
 * 节流函数
 */
function throttle(fn, delay = 300) {
  let last = 0
  return function () {
    const now = Date.now()
    const args = arguments
    const that = this
    if (now - last >= delay) {
      last = now
      fn.apply(that, args)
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
  var colorMap = {
    '极危': '#E34D59',
    '濒危': '#ED7B2F',
    '易危': '#E6A23C',
    '近危': '#7EB050',
    '无危': '#2BA471',
    '野生濒危，栽培普遍': '#E6A23C',
    '野生濒危': '#E6A23C',
    '部分物种濒危': '#ED7B2F'
  }
  return colorMap[status] || '#999999'
}

/**
 * 语音朗读
 */
function speak(text, callback) {
  wx.showToast({
    title: '正在朗读...',
    icon: 'none',
    duration: 1500
  })

  if (callback) {
    setTimeout(function () {
      callback && callback()
    }, 2000)
  }
}

/**
 * 点赞管理（本地存储）
 */
var LIKE_STORAGE_KEY = 'nature_encyclopedia_likes'

function getLikes() {
  try {
    return wx.getStorageSync(LIKE_STORAGE_KEY) || {}
  } catch (e) {
    return {}
  }
}

function toggleLike(id) {
  var likes = getLikes()
  likes[id] = !likes[id]
  try {
    wx.setStorageSync(LIKE_STORAGE_KEY, likes)
  } catch (e) {}
  return likes[id]
}

function isLiked(id) {
  var likes = getLikes()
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
  debounce: debounce,
  throttle: throttle,
  formatNumber: formatNumber,
  getStatusColor: getStatusColor,
  speak: speak,
  getLikes: getLikes,
  toggleLike: toggleLike,
  isLiked: isLiked,
  generateViews: generateViews,
  generateLikes: generateLikes
}
