$('[type=search]').oninput=filterItems
all('.qa button').forEach(btn=>btn.onclick=()=>{
  const open=btn.getAttribute('aria-expanded')==='true'
  btn.setAttribute('aria-expanded',!open)
  btn.nextElementSibling.setAttribute('aria-hidden',open)
})
