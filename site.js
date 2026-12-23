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
const step=document.querySelector('#passo')
const initial={text:state.textContent,step:step.textContent}
const choices=document.querySelectorAll('.switch button')
const range=document.querySelector('#posicao')
const area=value=>value.toFixed(2).replace('.',',')+' ha'
function showBoundary(mode){
  const before=mode==='antes'
  const custom=mode==='outra'
  const ratio=custom?Number(range.value)/100:0
  const offset=128*ratio
  const own=document.querySelector('#proprio')
  const neighbor=document.querySelector('#vizinho')
  for(const item of choices)item.setAttribute('aria-pressed',String(item.id===mode))
  document.querySelector('#exemplo figure').classList.toggle('after',!before)
  document.querySelector('#ajustar').hidden=!custom
  own.setAttribute('width',128+offset)
  neighbor.setAttribute('x',146+offset)
  neighbor.setAttribute('width',256-offset)
  document.querySelector('#exemplo .line').setAttribute('transform','translate('+offset+' 0)')
  // Larguras relativas de 1, 1 e 1. Arredondar só na apresentação.
  const strip=1.204708
  const left=area(strip*(before?2:1+ratio))
  const right=area(strip*(2-ratio))
  document.querySelector('#ha').textContent=left
  document.querySelector('#ha-vizinho').textContent=right
  document.querySelector('#comum').textContent=before?'1,20 ha':'0 ha'
  range.setAttribute('aria-valuetext','Seu imóvel com '+left+' e o vizinho com '+right)
  const explanation=before?initial.text:custom?
    'A linha vermelha separa os dois imóveis. A faixa em comum desaparece em qualquer posição deste teste.':
    'A sobreposição sumiu, mas a área de Seu Raimundo no mapa caiu pela metade. O vizinho manteve a mesma área.'
  if(state.textContent!==explanation)state.textContent=explanation
  const guide=before?initial.step:custom?
    'Mova a linha e compare as duas áreas. Para decidir onde fica a divisa, confira os marcos no terreno e as medidas da escritura com o vizinho.':
    'A faixa sumiu. A divisa está certa? Escolha “Outra linha” para ver por que só eliminar a sobreposição não responde a essa pergunta.'
  if(step.textContent!==guide)step.textContent=guide
}
for(const choice of choices)choice.onclick=()=>showBoundary(choice.id)
range.oninput=()=>{
  showBoundary('outra')
}
