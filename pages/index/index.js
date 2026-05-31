Page({
  data: {
    lastCheckedAt: ''
  },

  onLoad() {
    this.updateTimestamp()
  },

  updateTimestamp() {
    const now = new Date()
    this.setData({
      lastCheckedAt: now.toLocaleString()
    })
  }
})

