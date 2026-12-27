const repo = document.querySelector('#repo')
const statusText = document.querySelector('#status')
let timer
function message(text) {
  clearTimeout(timer)
  statusText.textContent = text
  timer = setTimeout(() => { statusText.textContent = '' }, 5200)
}

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(repo.value)
    message('已复制订阅地址。到轻启「管理 → 关注 → 添加订阅」粘贴。')
  } catch {
    repo.scrollIntoView({ block: 'center' })
    repo.focus({ preventScroll: true })
    repo.select()
    repo.setSelectionRange(0, repo.value.length)
    message('请长按选中的订阅地址，点「复制」。')
  }
}
document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', copyAddress))

function revealGuide() {
  const part = document.getElementById(location.hash.slice(1))
  if (part instanceof HTMLDetailsElement) {
    part.open = true
    part.scrollIntoView({ block: 'start' })
  }
}
window.addEventListener('hashchange', revealGuide)
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
  if (link.hash === location.hash) revealGuide()
}))
revealGuide()

const steps = document.querySelectorAll('[data-shot]')
const shot = document.querySelector('#shot')
const caption = document.querySelector('#caption')
const labels = { home: '01　粘贴分享链接', wx: '02　预览、保存封面与复制文案', save: '03　下载完成后保存至图库' }
steps.forEach(button => button.addEventListener('click', () => {
  const name = button.dataset.shot
  steps.forEach(b => b.setAttribute('aria-pressed', String(b === button)))
  shot.alt = labels[name]
  shot.src = 'media/' + name + '.jpg'
  caption.textContent = labels[name]
  if (window.matchMedia('(max-width:740px)').matches) shot.scrollIntoView({ block: 'center' })
}))
