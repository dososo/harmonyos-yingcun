const statusText = document.querySelector('#status')
let timer
function message(text) {
  clearTimeout(timer)
  statusText.textContent = text
  if (text) timer = setTimeout(() => { statusText.textContent = '' }, 5400)
}

async function copyAddress(button) {
  const field = document.getElementById(button.dataset.copy)
  try {
    await navigator.clipboard.writeText(field.href)
    message(field.id === 'repo' ? '订阅地址已复制。打开轻启，点「管理 → 关注 → 添加订阅」。' : '分享链接已复制，可以发给朋友了。')
  } catch {
    field.focus({ preventScroll: true })
    message('请长按上面的网址，选择「复制链接」。电脑上可右键复制链接地址。')
  }
}
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', () => copyAddress(button))
})

function revealGuide() {
  const target = document.getElementById(location.hash.slice(1))
  if (!target) return
  if (target.id === 'install') {
    document.querySelectorAll('.paths > details[open]').forEach(path => { path.open = false })
  }
  for (let part = target; part; part = part.parentElement) {
    if (part instanceof HTMLDetailsElement) part.open = true
  }
  target.scrollIntoView({ block: 'start' })
}
window.addEventListener('hashchange', revealGuide)
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
  if (link.hash === location.hash) revealGuide()
}))
revealGuide()

document.querySelectorAll('details[name] > summary').forEach(label => {
  label.addEventListener('click', () => requestAnimationFrame(() => {
    if (label.parentElement.open) label.scrollIntoView({ block: 'start' })
  }))
})

const steps = document.querySelectorAll('[data-shot]')
const shot = document.querySelector('#shot')
const caption = document.querySelector('#caption')
const labels = { home: '01　粘贴分享链接', wx: '02　预览、保存封面与复制文案', save: '03　下载完成后保存至图库' }
steps.forEach(button => button.addEventListener('click', () => {
  const name = button.dataset.shot
  steps.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.shot === name)))
  shot.alt = labels[name]
  shot.src = 'media/' + name + '.jpg'
  caption.textContent = labels[name]
  if (window.matchMedia('(max-width:740px)').matches && button.closest('.steps')) {
    const choice = document.querySelector('.picker [data-shot="' + name + '"]')
    choice.focus({preventScroll: true})
    choice.parentElement.parentElement.scrollIntoView({block:'center'})
  }
}))

const video = document.querySelector('video')
const poster = document.querySelector('.movie-play')
const playLink = document.querySelector('a[href="#film"]')
function showPlaybackError() {
  poster.hidden = false
  message('播放中断，请点「播放短片」重试，或单独打开视频。')
}
video.addEventListener('error', showPlaybackError)
function playMovie() {
  if (video.error) video.load()
  message('')
  video.controls = true
  poster.hidden = true
  video.focus({ preventScroll: true })
  video.play().catch(error => {
    if (error.name !== 'AbortError' && !video.error) showPlaybackError()
  })
}
video.controls = false
poster.hidden = false
poster.addEventListener('click', event => {
  event.preventDefault()
  playMovie()
})
playLink.addEventListener('click', playMovie)
video.addEventListener('ended', () => { poster.hidden = false; video.controls = false })
window.addEventListener('hashchange', () => {
  if (location.hash !== '#film') video.pause()
  else if (!video.paused) video.focus({preventScroll:true})
})
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && !document.fullscreenElement && !document.pictureInPictureElement) video.pause()
  }).observe(video)
}
