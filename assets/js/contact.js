const endpoint = 'https://formspree.io/f/mjyravoj'
const form=$('form')
const submit=$('form button')
const service=new URLSearchParams(location.search).get('service')
if(/^[0-5]$/.test(service))form.elements.service.selectedIndex=Number(service)+1
form.action=endpoint
submit.disabled=false
form.oninput=e=>e.target.setCustomValidity('')
form.onsubmit=async e=>{
  e.preventDefault()
  if(submit.disabled)return
  const message=form.elements.message
  if(!message.value.trim()){
    message.setCustomValidity('Enter a message.')
    return message.reportValidity()
  }
  const status=$('output')
  status.textContent=''
  void status.offsetWidth
  submit.disabled=true
  submit.textContent='Sending…'
  form.setAttribute('aria-busy','true')
  try{
    const body=new FormData(form)
    const response=await fetch(form.action,{
      method:form.method,
      body,
      headers:{Accept:'application/json'},
      signal:AbortSignal.timeout(20000)
    })
    if(!response.ok)throw Error()
    status.textContent='Formspree accepted your inquiry. Thank you!'
    form.reset()
  }catch{
    status.textContent='Submission could not be confirmed. Check your connection and try again.'
  }finally{
    form.removeAttribute('aria-busy')
    submit.disabled=false
    submit.textContent='Send message'
  }
}
