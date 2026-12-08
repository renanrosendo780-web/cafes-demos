const buttons=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('[data-card]')];
const status=document.querySelector('#filter-status');
for(const button of buttons){
  button.addEventListener('click',()=>{
    const type=button.dataset.kind;
    buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    cards.forEach(card=>{card.hidden=type!=='todos'&&card.dataset.card!==type;});
    status.textContent=type==='todos'?'Mostrando todos os sabores.':`Mostrando ${button.textContent.toLowerCase()}.`;
  });
}
