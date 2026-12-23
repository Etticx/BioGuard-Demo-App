/* Step-specific guidance over the unchanged product UI. No automatic approvals. */
(() => {
 const demo=window.BioGuardDemo;
 let target=null,step=null,paused=localStorage.getItem('bioguard-demo-guide-paused')==='1';
 const visible=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
 const text=e=>(e?.textContent||'').trim().replace(/\s+/g,' ');
 // A control matches by its accessible name or by the text on it. Case and a final full stop do not matter.
 const plain=value=>(value||'').trim().replace(/\s+/g,' ').replace(/ \(selected\)$/i,'').replace(/\.$/,'').toLowerCase();
 const nameIs=(e,label)=>plain(e.getAttribute('aria-label'))===plain(label)||plain(text(e))===plain(label);
 const nameStarts=(e,label)=>plain(e.getAttribute('aria-label')).startsWith(plain(label))||plain(text(e)).startsWith(plain(label));
 const inBar=e=>!!e.closest('#demo-toolbar');
 const controls=()=>[...document.querySelectorAll('button,a,[role="button"],[role="radio"],[role="tab"],[role="checkbox"],[role="link"]')].filter(e=>visible(e)&&!inBar(e));
 // A dialog such as the map covers the page, so look there first.
 const pick=matches=>matches.find(e=>e.closest('[aria-modal="true"]'))||matches[0];
 const button=(...labels)=>{for(const label of labels){const found=pick(controls().filter(e=>nameIs(e,label)));if(found)return found;}};
 const tab=label=>pick(controls().filter(e=>nameStarts(e,label)));
 const fillButton=()=>document.getElementById('demo-fill');
 const input=label=>[...document.querySelectorAll('input,textarea')].find(e=>visible(e)&&!inBar(e)&&(plain(e.getAttribute('aria-label'))===plain(label)||plain(e.closest('label')?.textContent)===plain(label)))||(label==='Inspection note'?[...document.querySelectorAll('textarea:not([aria-label]):not([name])')].find(visible):null);
 const heading=label=>[...document.querySelectorAll('h1,h2,h3,[role="heading"]')].some(e=>visible(e)&&nameIs(e,label));
 const empty=(...fields)=>fields.find(e=>e&&!e.value.trim());
 const field=name=>[...document.querySelectorAll(`[name="${name}"]`)].find(visible);
 const checked=e=>e&&(e.checked||text(e).endsWith(' (Selected)')||['aria-selected','aria-checked','aria-pressed'].some(a=>e.getAttribute(a)==='true'));
 const image=label=>document.querySelector(`[aria-label="${label}"],img[alt="${label}"]`);
 const make=(number,phase,message,element,at)=>({number,phase,message,element,at});
 const role=(name,number,message)=>make(number,'Switch role',message,name.toLowerCase());
 // These steps use a button from the closed panel, so the bar shows that one button directly.
 const directLabels={grounds:'Switch to Grounds',management:'Switch to Management',ecology:'Switch to Ecology',photo:'Use sample photo',date:'Advance to inspection date',reset:'Reset demo'};
 function openReport(number){
  const reference=demo.state.reports[0].reference;
  const all=button('All');
  const row=controls().find(e=>(e.getAttribute('aria-label')||'').startsWith(reference+':'));
  if(!row&&button('Reports')&&!checked(button('Reports')))return make(number,'Management','Click Reports to see the list.',button('Reports'));
  if(!row&&all&&!checked(all))return make(number,'Management','Click All to see every report.',all);
  return make(number,'Management','Click report '+reference+' to open it.',row);
 }
 function detail(){return !!document.querySelector('#detail h2');}
 function ecologyDetails(number,followup){
  if(button('Open job'))return make(number,'Ecology','Click Open job to view '+(followup?'the follow-up inspection.':'the assigned restoration job.'),button('Open job'));
  if(!heading('Job details')){
   const group=tab(followup?'Upcoming':'Active');
   if(!group&&button('Back'))return make(number,'Ecology','Click Back to return to My jobs and continue the assigned work.',button('Back'));
   if(group)return make(number,'Ecology',followup?'Click Upcoming inspections. The follow-up is separate from the approved restoration job.':'Click Active to find the assigned restoration job.',group);
  }
  return null;
 }
 function next(){
  const r=demo.state.reports[0],user=demo.state.user,last=r?.work_items.at(-1);
  if(!user){
   if(!button('Sign in')&&!input('Username'))return make(1,'Login','Go back to the sign in screen.',button('Back','Back to sign in'));
   const blank=empty(input('Username'),input('Password'));
   if(blank)return make(1,'Login','Click Fill example to enter the demo sign in details.',fillButton(),blank);
   return make(2,'Login','Click Sign in.',button('Sign in'));
  }
  if(!r){
   if(user.role!=='ground')return role('Grounds',3,'Switch to Grounds to report a plant.');
   const useLocation=button('Use this location');
   if(useLocation)return make(8,'Pin the location','Move the map until the pin is on the plant, then click Use this location.',useLocation);
   if(button('Submit report')){
    const blank=empty(input('Site or block'),input('Nearby landmark'),input('Note (optional)'));
    if(blank)return make(6,'Grounds report','Click Fill example to enter the place and a short note.',fillButton(),blank);
    if(button('Pin plant location'))return make(7,'Grounds report','Click Pin plant location to open the map.',button('Pin plant location'));
    return make(9,'Grounds report','Click Submit report to send it to Management.',button('Submit report'));
   }
   if(button('Report sighting'))return make(5,'Plant result','The example result is Mimosa pudica. Click Report sighting.',button('Report sighting'));
   if(button('Identify plant'))return make(4,'Plant photo','Click Identify plant to see the example result.',button('Identify plant'));
   if(controls().some(e=>/choose.*photo/i.test(e.getAttribute('aria-label')||text(e))))return make(3,'Plant photo','Click Use sample photo to add a plant photo.','photo');
   if(tab('Identifying'))return make(4,'Plant photo','Identifying the plant. This takes a moment.',null);
   return make(3,'Plant photo','Go back to the photo screen to report a plant.',button('Report a plant','Back'));
  }
  if(r.status==='completed'){
   if(user.role!=='management')return role('Management',35,'Click Management to review the closed case and download its demo PDF.');
   if(!detail())return openReport(35);
   if(localStorage.getItem('bioguard-demo-guide-pdf:'+r.id))return make(36,'Walkthrough complete','You completed the whole workflow. Use Reset demo to try again, or explore the closed record.','reset');
   return make(35,'Closed case','Click Download PDF for a browser-generated demo summary. The real product export also includes its full evidence appendix.',document.querySelector('#detail a[download]'));
  }
  if(!last){
   if(r.status==='closed'||r.status==='cancelled')return make(14,'Closed report','This report is closed. Reset the demo to try the full example.','reset');
   if(user.role!=='management')return role('Management',10,'Report sent. Switch to Management to review it.');
   if(!detail())return openReport(11);
   const confirmBox=[...document.querySelectorAll('input[type="checkbox"]')].find(e=>/it may be removed at this site/i.test(e.closest('label')?.textContent||'')&&visible(e.closest('label')));
   if(confirmBox&&!confirmBox.checked)return make(12,'Confirm the plant','Check the plant, then tick the box to confirm it.',confirmBox.closest('label'));
   const team=field('assigned_team_id'),due=field('due_on'),assign=button('Assign removal and replanting');
   if(confirmBox&&(!team||!due))return make(12,'Prepare the plan','Preparing the example plan. This takes a moment.',null);
   const blank=empty(team,due);
   if(blank)return make(13,'Assign the work','Click Fill example to choose the team and date.',fillButton(),blank);
   if(assign)return make(14,'Assign the work','Read the plan, then click Assign removal and replanting.',assign);
   return make(12,'Confirm the plant','Choose the removal and replanting option to continue.',null);
  }
  if(last?.status==='awaiting_verification'){
   const final=!!last.followup_of;
   if(user.role!=='management')return role('Management',final?32:23,'Ecology has submitted '+(final?'the follow-up findings.':'restoration evidence.')+' Click Management to review it.');
   if(!detail())return openReport(final?33:24);
   const review=button('Mark inspection reviewed');
   if(review){const note=[...document.querySelectorAll('textarea[name^="inspection_review_"]')].find(visible);if(!note?.value.trim())return make(25,'Review the initial inspection','Click Fill example fields to add an inspection review note, then review the result before approving the work.',fillButton());
    return make(26,'Review the initial inspection','Click Mark inspection reviewed to accept the recorded inspection result.',review);}
   if(!field('verification_notes')?.value.trim())return make(final?33:27,'Review the evidence','Review the photos and findings, then click Fill example fields to add the Management review note. You can edit the note.',fillButton());
   return make(final?34:28,final?'Close the case':'Schedule the follow-up',final?'Click Approve and close to accept the successful follow-up and close the whole case.':'Check the follow-up date, then click Approve and schedule inspection. The default is replanting date plus 14 days.',button(final?'Approve and close':'Approve and schedule inspection'));
  }
  if(last){
   const followup=!!last.followup_of;
   if(user.role!=='ecology')return role('Ecology',followup?29:15,'Click Ecology to '+(followup?'open the linked follow-up inspection.':'carry out the assigned inspection and restoration work.'));
   const opening=ecologyDetails(followup?29:16,followup);if(opening)return opening;
   if(followup&&last.due_on!==demo.day())return make(29,'Scheduled inspection','This visit is locked until '+last.due_on+'. Click Advance to inspection date to simulate that date. No real computer clock is changed.','date');
   if(last.status==='assigned')return make(followup?30:17,'Accept the job','Click Accept job. This opens the fields for '+(followup?'the scheduled follow-up findings.':'the initial inspection and restoration evidence.'),button('Accept job'));
   if(followup){
    if(!checked(button('Not observed')))return make(31,'Follow-up findings','For the successful sample, choose Not observed: the target invasive plant has not reappeared.',button('Not observed'));
    if(!checked(button('Healthy')))return make(31,'Follow-up findings','Choose Healthy to record that the sample replacement planting is doing well.',button('Healthy'));
    if(!checked(button('No')))return make(31,'Follow-up findings','Choose No for other suspected invasive plants in this successful example.',button('No'));
    if(!input('Visit note')?.value.trim())return make(31,'Follow-up evidence','Click Fill example fields to add a visit note. The visit date is fixed to the inspection date.',fillButton());
    if(!image('Removal or visit evidence preview'))return make(31,'Follow-up evidence','Click Use sample photo to add the current-site evidence image, or choose a photo yourself.','photo');
    return make(31,'Submit follow-up','Click Send to management. Management must review these findings before the case can close.',button('Send to management'));
   }
   if(!last.inspections?.length){
    if(!input('Inspection note'))return make(18,'Initial site inspection','For the successful walkthrough, click No more plants found under Inspection result.',button('No more plants found'));
    if(!input('Inspection note')?.value.trim())return make(19,'Initial site inspection','Click Fill example fields to add an inspection note. The date is already filled.',fillButton());
    return make(20,'Submit initial inspection','Click Send inspection result. This records the site check; restoration evidence is submitted separately.',button('Send inspection result'));
   }
   const removed=document.querySelector('[role="checkbox"][aria-label="Removal completed as instructed"]');
   if(removed&&!checked(removed))return make(21,'Restoration evidence','After reviewing the sample work instructions, tick Removal completed as instructed.',removed);
   if(!input('Quantity planted')?.value||!input('Visit note')?.value.trim())return make(21,'Restoration details','Click Fill example fields to enter the planted quantity and visit note. Check the removal and planting dates.',fillButton());
   if(!image('Removal or visit evidence preview'))return make(22,'Removal photo','Click Use sample photo once to fill the removal evidence image. This is an illustrative image, not proof of field work.','photo');
   if(!image('Replanting evidence preview'))return make(22,'Replanting photo','Click Use sample photo again to fill the separate replanting evidence image.','photo');
   return make(22,'Submit restoration','Click Send to management to submit the completed removal and replanting evidence for review.',button('Send to management'));
  }
  return make(1,'Explore','Open a report to continue the guided example. Reset demo starts a clean walkthrough.','reset');
 }
 function mount(){
  const bar=document.getElementById('demo-toolbar');if(!bar){setTimeout(mount,100);return;}
  const hint=document.getElementById('demo-hint'),show=document.getElementById('demo-show-step'),toggle=document.getElementById('demo-guide-toggle'),badge=document.getElementById('demo-step'),direct=document.getElementById('demo-direct'),fill=document.getElementById('demo-fill'),panel=document.getElementById('demo-panel');
  // Write only real changes, because the page observer also sees the bar.
  const set=(e,key,value)=>{if(e[key]!==value)e[key]=value;};
  function showDirect(action){
   set(direct,'hidden',!action);set(show,'hidden',!!action||paused);set(fill,'hidden',!!action);
   if(action&&direct.dataset.action!==action){direct.dataset.action=action;direct.textContent=directLabels[action];}
  }
  toggle.textContent=paused?'Resume guide':'Hide guide';
  const arrow=document.createElement('div');arrow.id='demo-guide-arrow';arrow.setAttribute('aria-hidden','true');arrow.innerHTML='<svg width="30" height="34" viewBox="0 0 30 34"><path d="M15 2v25M5 19l10 11 10-11" fill="none" stroke="#b45a00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.append(arrow);
  function position(){
   if(paused||!panel.hidden||!visible(target)){set(arrow,'hidden',true);return;}
   const r=target.getBoundingClientRect(),height=bar.getBoundingClientRect().bottom,inside=!!target.closest('#demo-toolbar');
   if(inside||r.bottom<height+10||r.top>innerHeight-15){set(arrow,'hidden',true);return;}
   set(arrow,'hidden',false);
   if(innerWidth-r.right>42){arrow.style.transform='rotate(90deg)';arrow.style.left=(r.right+6)+'px';arrow.style.top=Math.max(height+3,r.top+r.height/2-17)+'px';}
   else if(r.left>42){arrow.style.transform='rotate(-90deg)';arrow.style.left=(r.left-36)+'px';arrow.style.top=Math.max(height+3,r.top+r.height/2-17)+'px';}
   else{arrow.style.transform='none';arrow.style.left=Math.max(8,Math.min(innerWidth-38,r.right-34))+'px';arrow.style.top=Math.max(height+3,r.top-38)+'px';}
  }
  function mark(element){
   if(target!==element){target?.classList.remove('demo-next-target');target=element;}
   if(target&&!target.classList.contains('demo-next-target'))target.classList.add('demo-next-target');
  }
  function update(){
   if(paused){mark(null);showDirect(null);set(badge,'hidden',true);set(hint,'textContent','The guide is hidden. Open Demo controls to resume it.');position();return;}
   step=next();
   const action=typeof step.element==='string'?step.element:null;showDirect(action);mark(action?direct:step.element||null);
   set(badge,'hidden',false);set(badge,'textContent','Step '+step.number);set(hint,'textContent',step.message);
   if(bar.dataset.guideStep!==String(step.number))bar.dataset.guideStep=String(step.number);if(bar.dataset.guidePhase!==step.phase)bar.dataset.guidePhase=step.phase;
   set(show,'disabled',!target);position();
  }
  show.addEventListener('click',()=>{const place=step?.at||target;if(!place)return;place.scrollIntoView({block:'center',inline:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});(place.querySelector('input')||place).focus?.({preventScroll:true});setTimeout(position,400);});
  toggle.addEventListener('click',()=>{paused=!paused;localStorage.setItem('bioguard-demo-guide-paused',paused?'1':'0');toggle.textContent=paused?'Resume guide':'Hide guide';update();});
  let timer;const schedule=()=>{clearTimeout(timer);timer=setTimeout(update,100);};
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-selected','aria-checked','aria-pressed','aria-disabled','disabled','hidden']});
  document.addEventListener('input',schedule,true);document.addEventListener('change',schedule,true);document.addEventListener('click',schedule,true);
  document.addEventListener('click',e=>{if(e.target.closest?.('#detail a[download]')&&demo.state.reports[0])localStorage.setItem('bioguard-demo-guide-pdf:'+demo.state.reports[0].id,'1');},true);
  window.addEventListener('bioguard:demo-state',schedule);window.addEventListener('bioguard:demo-panel',schedule);window.addEventListener('scroll',position,true);window.addEventListener('resize',position);update();
 }
 mount();
})();
