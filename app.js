document.documentElement.classList.remove('no-js');
const menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('#navigation').classList.toggle('open',open)});
function updatePlanner(){const name=document.querySelector('#petname').value.trim();const kind=document.querySelector('#pettype').value;document.querySelector('#planner-title').textContent=name?`${name}’s daily care planner`:'Your daily care planner';const tasks=['Refresh water and follow the usual feeding plan',kind==='cat'?'Clean and check the litter area':'Bathroom breaks and a suitable walk','Make time for play and connection','Check and tidy the resting area','Note questions for your veterinarian'];document.querySelector('#tasks').replaceChildren(...tasks.map(text=>{const li=document.createElement('li');li.textContent='☐ '+text;return li}));const notes=document.querySelector('#notes').value.trim();document.querySelector('#custom-note').textContent=notes?'My reminder: '+notes:'';document.querySelector('#planner-status').textContent='Your checklist is ready. Choose “Print my planner” to print or save as PDF.';}
document.querySelector('#create-planner')?.addEventListener('click',updatePlanner);
document.querySelector('#print-planner')?.addEventListener('click',()=>{updatePlanner();window.print()});

// Close the mobile menu after navigation or Escape.
const navigation=document.querySelector('#navigation');
navigation?.addEventListener('click',event=>{if(event.target.closest('a')){navigation.classList.remove('open');menu?.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&navigation?.classList.contains('open')){navigation.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.focus()}});
