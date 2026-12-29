const menu=document.querySelector('.toggle'), nav=document.querySelector('nav')
function toggle(show){
  menu.setAttribute('aria-expanded',String(show))
  nav.classList.toggle('shown',show)
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('shown')){toggle(false);menu.focus()}}
const search=document.querySelector('[type=search]')
if(search){
  const rows=[...document.querySelectorAll('.paper')]
  function update(){
    const terms=search.value.trim().toLowerCase().split(/\s+/)
    let count=0
    for (let row of rows){
      row.hidden=!terms.every(term=>row.textContent.toLowerCase().includes(term))
      if(!row.hidden)count++
    }
    document.querySelector('#count').textContent=count+(count===1?' paper':' papers')
    document.querySelector('#empty').hidden=count>0
  }
  search.oninput=update
  document.querySelector('#clear').onclick=()=>{search.value='';update();search.focus()}
  update()
}
document.querySelectorAll('[data-copy]').forEach(button=>{
  const label=button.querySelector('span'),initial=label.textContent
  label.setAttribute('aria-live','polite')
  button.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(button.dataset.copy)
      label.textContent='Copied'
      setTimeout(()=>label.textContent=initial,1700)
    }catch{window.prompt(initial,button.dataset.copy)}
  }
})
