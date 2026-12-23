(() => {
 const demo=window.BioGuardDemo;
 function button(label,action){const b=document.createElement('button');b.textContent=label;b.type='button';b.addEventListener('click',action);return b;}
 function fill(input,value){const proto=input.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:input.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(input,value);input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));}
 const visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
 const picked=label=>!!document.querySelector(`[role="radio"][aria-label="${label}"][aria-checked="true"]`);
 // Each note matches the job on screen, so the example record reads like a real one.
 function exampleNote(label){
  const user=demo.state.user,shown=document.getElementById('detail')?.textContent||'';
  const report=demo.state.reports.find(r=>shown.includes(r.reference))||demo.state.reports[0],followup=!!report?.work_items.at(-1)?.followup_of;
  if(label.includes('problem')||label.includes('obstacle'))return 'Path is flooded today. We need a new visit date.';
  if(label.includes('inspection_review_'))return 'Inspection is complete. No extra plants to assign.';
  if(label.includes('verification_notes'))return followup?'No regrowth and healthy replacements. Ready to close.':'Photos and dates match the approved plan.';
  if(label.includes('visit note'))return followup?'No regrowth. All three replacement plants have new leaves.':'Removed the whole plant with roots. Planted three replacements.';
  if(label.includes('inspection note')||(user?.role==='ecology'&&!label.trim()))return picked('Unable to inspect')?'Path is flooded today. We need a new visit date.':picked('Yes, more plants found')?'More plants found beside the path. Each one is pinned below.':'Checked both path edges in the marked block. No other plants seen.';
  if(label.includes('note (optional)')&&user?.role==='ground')return 'Growing along the path edge, close to the mall walkway.';
  return '';
 }
 function fillFields(){
  for(const input of document.querySelectorAll('input,textarea,select')){
   if(['file','checkbox','radio','hidden'].includes(input.type)||input.disabled||input.readOnly||!visible(input)||input.closest('#demo-toolbar'))continue;
   const label=((input.getAttribute('aria-label')||'')+' '+(input.name||'')+' '+(input.closest('label')?.textContent||'')).toLowerCase();
   if(input.type==='password'){if(!demo.state.user)fill(input,'123');continue;}
   if(label.includes('username')){if(!demo.state.user)fill(input,'grounds');continue;}
   // Text that is already there, such as the prepared plan, stays as it is.
   if(input.value.trim())continue;
   let value='';
   if(input.tagName==='SELECT'){if(input.name==='assigned_team_id')value='ecology-team';}
   else if(input.type==='date')value=demo.day();
   else if(label.includes('site or block'))value='Near Elmina Lake';
   else if(label.includes('nearby landmark'))value='Path beside Elmina Lakeside Mall';
   else if(label.includes('quantity'))value='3';
   else value=exampleNote(label);
   if(value)fill(input,value);
  }
 }
 // Feed a local sample file through the original Expo image picker, using its normal change event.
 const originalClick=HTMLInputElement.prototype.click;
 HTMLInputElement.prototype.click=function(){if(this.type!=='file'||!window.__demoSamplePhoto)return originalClick.call(this);window.__demoSamplePhoto=false;const input=this;demo.realFetch('/BioGuard-Demo-App/samples/mimosa.jpg').then(r=>r.blob()).then(blob=>{const transfer=new DataTransfer();transfer.items.add(new File([blob],'demo-mimosa.jpg',{type:'image/jpeg'}));input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));}).catch(()=>originalClick.call(input));};
 const originalDispatch=HTMLInputElement.prototype.dispatchEvent;
 HTMLInputElement.prototype.dispatchEvent=function(event){if(this.type==='file'&&event.type==='click'&&window.__demoSamplePhoto){this.click();return true;}return originalDispatch.call(this,event);};
 const nameOf=e=>e.getAttribute('aria-label')||e.textContent.trim();
 const shownImage=label=>!!document.querySelector(`[aria-label="${label}"],img[alt="${label}"]`);
 const choosers=()=>[...document.querySelectorAll('button,[role="button"]')].filter(b=>!b.closest('#demo-toolbar')&&!b.disabled&&b.getAttribute('aria-disabled')!=='true'&&visible(b)&&(/choose.*(photo|image)/i.test(nameOf(b))||/choose.*(photo|image)/i.test(b.textContent)));
 function sample(){
  const all=choosers();
  // Fill the removal or visit photo first, then the replanting photo.
  const target=all.find((b,i)=>!shownImage(/replanting/i.test(nameOf(b))||i===1?'Replanting evidence preview':'Removal or visit evidence preview'))||all[0];
  if(!target)return false;
  window.__demoSamplePhoto=true;setTimeout(()=>{window.__demoSamplePhoto=false;},3000);target.click();return true;
 }
 const roles=[['grounds','Grounds'],['management','Management'],['ecology','Ecology']];
 function mount(){
  const make=(tag,id,text='')=>{const e=document.createElement(tag);if(id)e.id=id;e.textContent=text;return e;};
  const bar=make('aside','demo-toolbar');bar.setAttribute('aria-label','Demo guide');

  // The current step comes first, then the few buttons it needs.
  const line=make('div');line.className='demo-step-line';
  const badge=make('span','demo-step'),hint=make('p','demo-hint','Starting the demo guide.');hint.setAttribute('aria-live','polite');badge.hidden=true;
  line.append(badge,hint);
  const row=make('div');row.className='demo-controls';
  const show=button('Show me',()=>{});show.id='demo-show-step';
  const direct=button('',()=>actions[direct.dataset.action]?.());direct.id='demo-direct';direct.hidden=true;
  const fillButton=button('Fill example',fillFields);fillButton.id='demo-fill';
  const more=button('Demo controls',()=>open(panel.hidden));more.id='demo-more';more.setAttribute('aria-controls','demo-panel');more.setAttribute('aria-expanded','false');
  const resetButton=button('Reset demo',()=>reset());resetButton.id='demo-reset';
  row.append(show,direct,fillButton,more,resetButton);

  // Everything else waits in a panel.
  const panel=make('section','demo-panel');panel.hidden=true;panel.setAttribute('aria-label','Demo controls');
  const status=make('p','demo-panel-status');status.setAttribute('role','status');
  const roleTitle=make('strong','demo-role-title','Switch role'),roleRow=make('div');roleRow.className='demo-panel-row';roleRow.setAttribute('role','group');roleRow.setAttribute('aria-labelledby','demo-role-title');
  const roleButtons=roles.map(([key,label])=>{const b=button(label,()=>demo.login(key));b.dataset.role=key;return b;});roleRow.append(...roleButtons);
  // The browser needs a moment to prepare the photo, so stop a second click until it shows.
  function waitForPhoto(before){
   direct.disabled=true;if(direct.dataset.action==='photo')direct.textContent='Adding photo...';
   const started=performance.now(),timer=setInterval(()=>{
    if(document.images.length===before&&performance.now()-started<5000)return;
    clearInterval(timer);direct.disabled=false;if(direct.dataset.action==='photo')direct.textContent='Use sample photo';
   },150);
  }
  const usePhoto=()=>{const before=document.images.length;if(sample()){open(false);waitForPhoto(before);}else{open(true);status.textContent='Open a screen with a Choose photo button first.';}};
  const goToDate=()=>{const waiting=demo.state.reports.some(r=>r.work_items.some(w=>w.followup_of&&!['verified','cancelled'].includes(w.status)));if(waiting)demo.advance();else{open(true);status.textContent='A follow-up inspection is not scheduled yet.';}};
  const reset=()=>{if(confirm('Clear the demo reports and photos in this browser?'))demo.reset();};
  const actions={photo:usePhoto,date:goToDate,reset,grounds:()=>demo.login('grounds'),management:()=>demo.login('management'),ecology:()=>demo.login('ecology')};
  const toolTitle=make('strong','','Demo tools'),toolRow=make('div');toolRow.className='demo-panel-row';
  const toggle=button('Hide guide',()=>{});toggle.id='demo-guide-toggle';
  toolRow.append(button('Use sample photo',usePhoto),button('Advance to inspection date',goToDate),toggle);
  const clock=make('p','demo-clock');
  panel.append(roleTitle,roleRow,toolTitle,toolRow,status,clock);
  function open(next){if(panel.hidden===!next)return;panel.hidden=!next;more.setAttribute('aria-expanded',String(next));status.textContent='';window.dispatchEvent(new Event('bioguard:demo-panel'));}
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){open(false);more.focus();}});
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!bar.contains(e.target))open(false);});

  const notice=make('p','','Demo with sample data. The AI result is a fixed example and nothing is really sent.');notice.className='demo-notice';
  const disclosure=make('div');disclosure.className='demo-disclosure';
  const repository=make('a','','View full BioGuard repository');repository.href='https://github.com/Etticx/BioGuard';repository.target='_blank';repository.rel='noopener noreferrer';
  disclosure.append(make('strong','','DEMO ONLY - NOT THE FULL APPLICATION'),make('span','','This is a frontend walkthrough. The full working app is in the separately submitted repository.'),repository);
  const content=make('div');content.className='demo-main-controls';content.append(line,row,notice);
  bar.append(content,disclosure,panel);document.body.append(bar);

  const resize=()=>{document.documentElement.style.setProperty('--demo-bar-height',bar.offsetHeight+'px');if(!document.getElementById('root'))document.body.classList.add('demo-management');};new ResizeObserver(resize).observe(bar);resize();
  function update(){
   clock.textContent='Demo date: '+demo.showDate(demo.day())+'. Everything stays in this browser.';
   for(const b of roleButtons)b.setAttribute('aria-pressed',String(demo.state.user?.username===b.dataset.role));
  }
  window.addEventListener('bioguard:demo-state',update);update();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
