const modal=$('dialog')
all('article button').forEach(btn=>btn.onclick=()=>{
  const card=btn.parentElement
  $('#title').textContent=card.querySelector('h3').textContent
  $('dialog p').textContent=card.querySelector('p').textContent
  modal.querySelector('img')?.remove()
  modal.prepend(card.querySelector('img').cloneNode())
  modal.showModal()
})
$('dialog button').onclick=()=>modal.close()
