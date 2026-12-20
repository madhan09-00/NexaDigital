const $ = s => document.querySelector(s)
const all = s => document.querySelectorAll(s)
const light = on => {
  document.documentElement.classList.toggle('light',on)
  $('#theme').setAttribute('aria-pressed',on)
}
try { light(localStorage.getItem('theme')==='light') } catch { light(false) }
$('#theme').onclick=()=>{
  light(!document.documentElement.classList.contains('light'))
  try { localStorage.setItem('theme',document.documentElement.className) } catch {}
}
const menu=open=>{
  $('#menu').classList.toggle('open',open)
  $('#toggle').setAttribute('aria-expanded',open)
  if(open)$('#menu a').focus()
}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#menu').classList.contains('open')){
    menu(false)
    $('#toggle').focus()
  }
})
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)})
window.onscroll=()=>$('#up').hidden=scrollY<400
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
if(!reduced.matches && window.IntersectionObserver){
  const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(isIntersecting){
      target.animate([{opacity:0.2,transform:'translateY(16px)'},{}],{duration:500})
      observer.unobserve(target)
    }
  }))
  all('section').forEach(el=>observer.observe(el))
}
function filterItems(){
  const category=$('[aria-pressed=true].filter')?.textContent || 'All'
  const query=$('[type=search]')?.value.trim().toLowerCase() || ''
  let count=0
  all('[data-cat]').forEach(el=>{
    el.hidden=(category!=='All' && category!==el.dataset.cat)||!el.textContent.toLowerCase().includes(query)
    if(!el.hidden)count++
  })
  if($('[role=status]'))$('[role=status]').textContent=count?'':'No matches. Try another search or category.'
}
all('.filters button').forEach(btn=>{
  btn.className='filter'
  btn.onclick=()=>{
    all('.filter').forEach(el=>el.setAttribute('aria-pressed',el===btn))
    filterItems()
  }
})
// Draw a twisted luminous ribbon using closed parametric curves.
if($('canvas')){
  const canvas=$('canvas')
  canvas.width=canvas.height=1200
  const ctx=canvas.getContext('2d')
  ctx.translate(600,600)
  ctx.rotate(-0.52)
  ctx.globalCompositeOperation='lighter'
  for(let k=0;k<135;k++){
    const u=k/134
    ctx.beginPath()
    for(let j=0;j<=540;j++){
      const t=j*Math.PI/270
      const r=350+85*Math.cos(3*t+u*3)+105*Math.sin(t+u*3.8)
      ctx.lineTo(r*Math.cos(t),r*.78*Math.sin(t)+100*Math.cos(2*t+u*4))
    }
    ctx.strokeStyle='hsla('+(225+62*u)+',100%,64%,.54)'
    ctx.lineWidth=1.8
    ctx.stroke()
  }
  for(let k=1;k<155;k++){
    ctx.fillStyle='rgba(185,155,255,'+(k%8)/10+')'
    ctx.fillRect(555*Math.sin(k*85),510*Math.cos(k*31),k%5,k%5)
  }
}
