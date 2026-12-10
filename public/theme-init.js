// Apply the persisted theme before first paint. Dark is the default.
;(function () {
  try {
    var stored = localStorage.getItem('portfolio-theme-v2')
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark'
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    var themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#0c0b0a' : '#f6f3ed')
    }
  } catch (error) {
    document.documentElement.setAttribute('data-theme', 'dark')
  }
})()
