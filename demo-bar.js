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
 function guidance(){
  const r=demo.state.reports[0],jobs=r?.work_items||[],last=jobs.at(-1);
  if(!demo.state.user)return 'Start: sign in as grounds / 123. The same password works for management and ecology.';
  if(!r)return 'Grounds: use the sample photo, identify it, then report it. Fill the site details and pin its position on the map.';
  if(r.status==='completed')return 'Finished: Management accepted the follow-up and closed the case. Download the demo PDF or reset to start again.';
  if(!jobs.length)return 'Next: switch to Management, open the report, review the guidance, choose the Ecology team/date and approve the illustrated restoration plan.';
  if(last.status==='awaiting_verification')return last.followup_of?'Next: Management reviews the follow-up findings and approves closure.':'Next: Management marks the inspection result reviewed, then approves restoration to schedule the follow-up.';
  if(last.followup_of)return last.due_on!==demo.day()?'Follow-up is scheduled for '+last.due_on+'. View it in Upcoming inspections; use Advance to inspection date to unlock the simulated visit.':'Ecology: open Upcoming inspections, accept the visit, answer Not observed / Healthy / No, add a photo and submit. Then switch to Management for closure.';
  return 'Ecology: accept the job, record the initial inspection result, then record removal and replanting dates, quantity and two evidence photos. Send to Management.';
 }
 function mount(){
  const bar=document.createElement('aside');bar.id='demo-toolbar';bar.setAttribute('aria-label','Demo walkthrough controls');
  const title=document.createElement('div');title.className='demo-title';title.textContent='BioGuard interactive demo';
  const notice=document.createElement('span');notice.textContent='Frontend only · Sample identification and AI plans · No real reports sent';notice.className='demo-notice';
  const row=document.createElement('div');row.className='demo-controls';
  row.append(button('Grounds',()=>demo.login('grounds')),button('Management',()=>demo.login('management')),button('Ecology',()=>demo.login('ecology')),button('Fill example fields',fillFields),button('Use sample photo',()=>{if(!sample())document.getElementById('demo-hint').textContent='Open a screen with a Choose photo button first.';}),button('Advance to inspection date',()=>demo.advance()),button('Reset demo',()=>{if(confirm('Clear this browser’s demo progress and sample photos?'))demo.reset();}));
  const hint=document.createElement('p');hint.id='demo-hint';hint.setAttribute('aria-live','polite');
  const clock=document.createElement('small');clock.id='demo-clock';
  const header=document.createElement('div');header.className='demo-header';
  const introduction=document.createElement('div');introduction.append(title,notice);
  const disclosure=document.createElement('div');disclosure.className='demo-disclosure';
  const label=document.createElement('strong');label.textContent='DEMO ONLY - NOT THE FULL APPLICATION';
  const explanation=document.createElement('span');explanation.textContent='This is a frontend walkthrough. The full working app is in the separately submitted repository.';
  const repository=document.createElement('a');repository.href='https://github.com/Etticx/BioGuard';repository.target='_blank';repository.rel='noopener noreferrer';repository.textContent='View full BioGuard repository';
  disclosure.append(label,explanation,repository);header.append(introduction,disclosure);
  const content=document.createElement('div');content.className='demo-main-controls';content.append(introduction,row,hint,clock);
  bar.append(content,disclosure);document.body.append(bar);
  const resize=()=>{document.documentElement.style.setProperty('--demo-bar-height',bar.offsetHeight+'px');if(!document.getElementById('root'))document.body.classList.add('demo-management');};new ResizeObserver(resize).observe(bar);resize();
  function update(){hint.textContent=guidance();clock.textContent='Demo date: '+demo.day()+' (Malaysia) · Data stays in this browser · Any uploaded image shows the same prewritten Mimosa example.';}
  window.addEventListener('bioguard:demo-state',update);update();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
