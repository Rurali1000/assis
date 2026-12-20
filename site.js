const modal=document.querySelector('dialog')
const player=modal.querySelector('video')
for(const link of document.querySelectorAll('[data-video]')){
  link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||!modal.showModal)return
    event.preventDefault()
    const demo=link.dataset.video==='demo'
    modal.querySelector('h2').textContent=demo?'Assis em funcionamento':'Conheça o Assis'
    modal.querySelector('.trans').href=demo?'demonstracao.txt':'apresentacao.txt'
    player.src=link.href
    modal.showModal()
    player.play().catch(()=>{})
  })
}
modal.querySelector('button').onclick=()=>modal.close()
modal.onclick=event=>{
  if(event.target===modal){
    const box=modal.getBoundingClientRect()
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)modal.close()
  }
}
modal.addEventListener('close',()=>{
  player.pause()
  player.removeAttribute('src')
  player.load()
})
const state=document.querySelector('#estado')
const intro=state.textContent
const choices=document.querySelectorAll('.switch button')
for(const choice of choices){
  choice.onclick=()=>{
    const after=choice.id==='depois'
    for(const item of choices)item.setAttribute('aria-pressed',String(item===choice))
    document.querySelector('figure').classList.toggle('after',after)
    document.querySelector('#ha').textContent=after?'1,20 ha':'2,41 ha'
    document.querySelector('#comum').textContent=after?'0 ha':'1,20 ha'
    state.textContent=after?'A sobreposição desapareceu e a área no mapa caiu cerca de 50%. Confira os marcos antes de aceitar a proposta.':intro
  }
}
