/* Shows one step at a time over the real screens. It never approves anything by itself. */
(() => {
 const demo=window.BioGuardDemo,words=window.BioGuardDemoLanguage,{demoT,label:shown}=words;
 let target=null,step=null,paused=localStorage.getItem('bioguard-demo-guide-paused')==='1';
 const visible=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
 const text=e=>(e?.textContent||'').trim().replace(/\s+/g,' ');
 // A control matches by its accessible name or by the text on it, in English or in the language on screen. Case and a final full stop do not matter.
 const plain=value=>(value||'').trim().replace(/\s+/g,' ').replace(/ \((selected|dipilih)\)$/i,'').replace(/\.$/,'').toLowerCase();
 const names=label=>[plain(label),plain(shown(label))];
 const namesOf=e=>[plain(e.getAttribute('aria-label')),plain(text(e))];
 const nameIs=(e,label)=>names(label).some(name=>namesOf(e).includes(name));
 const nameStarts=(e,label)=>names(label).some(name=>namesOf(e).some(own=>own.startsWith(name)));
 const inBar=e=>!!e.closest('#demo-toolbar');
 const controls=()=>[...document.querySelectorAll('button,a,[role="button"],[role="radio"],[role="tab"],[role="checkbox"],[role="link"]')].filter(e=>visible(e)&&!inBar(e));
 // A dialog such as the map covers the page, so look there first.
 const pick=matches=>matches.find(e=>e.closest('[aria-modal="true"]'))||matches[0];
 const button=(...labels)=>{for(const label of labels){const found=pick(controls().filter(e=>nameIs(e,label)));if(found)return found;}};
 const tab=label=>pick(controls().filter(e=>nameStarts(e,label)));
 const fillButton=()=>document.getElementById('demo-fill');
 const input=label=>[...document.querySelectorAll('input,textarea')].find(e=>visible(e)&&!inBar(e)&&(names(label).includes(plain(e.getAttribute('aria-label')))||names(label).includes(plain(e.closest('label')?.textContent))))||(label==='Inspection note'?[...document.querySelectorAll('textarea:not([aria-label]):not([name])')].find(visible):null);
 const heading=label=>[...document.querySelectorAll('h1,h2,h3,[role="heading"]')].some(e=>visible(e)&&nameIs(e,label));
 const empty=(...fields)=>fields.find(e=>e&&!e.value.trim());
 const field=name=>[...document.querySelectorAll(`[name="${name}"]`)].find(visible);
 const checked=e=>e&&(e.checked||/ \((Selected|Dipilih)\)$/.test(text(e))||['aria-selected','aria-checked','aria-pressed'].some(a=>e.getAttribute(a)==='true'));
 const image=label=>[...document.querySelectorAll('[aria-label],img[alt]')].find(e=>names(label).includes(plain(e.getAttribute('aria-label')||e.alt)));
 const make=(number,phase,message,element,at)=>({number,phase,message,element,at});
 const daysTo=date=>Math.round((Date.parse(date)-Date.parse(demo.day()))/86400000);
 const role=(name,number,message)=>make(number,'Switch role',message,name.toLowerCase());
 // These steps use a button from the closed panel, so the bar shows that one button directly.
 const directLabels={grounds:'Switch to Grounds',management:'Switch to Management',ecology:'Switch to Ecology',photo:'Use sample photo',before:'Go to 3 days before',date:'Advance to inspection date',reset:'Reset demo'};
 function openReport(number){
  const reference=demo.state.reports[0].reference;
  const all=button('All');
  const row=controls().find(e=>(e.getAttribute('aria-label')||'').startsWith(reference+':'));
  if(!row&&button('Reports')&&!checked(button('Reports')))return make(number,'Management','Click Reports to see the list.',button('Reports'));
  if(!row&&all&&!checked(all))return make(number,'Management','Click All to see every report.',all);
  return make(number,'Management',demoT('Click report {reference} to open it.',{reference}),row);
 }
 function detail(){return !!document.querySelector('#detail h2');}
 // Opens the right job first. Returns nothing once the job is on screen.
 function openJob(number,followup,due){
  // Another report's job is on screen.
  if(heading('Job details')&&demo.state.reports.slice(1).some(other=>document.body.textContent.includes(other.reference)))return make(number,'Ecology','Go back to the job list.',button('Back to jobs','Back'));
  if(heading('Job details')||button('Accept job','Send to Management','Send inspection result','Save draft'))return null;
  const group=tab(followup?'Upcoming':'Active'),name=followup?'Upcoming':'Active';
  // A visit reminder above the tabs has its own Open job button. It opens the follow-up, never a new job.
  const open=controls().filter(e=>nameIs(e,'Open job')),reminder=e=>!!group&&!!(e.compareDocumentPosition(group)&Node.DOCUMENT_POSITION_FOLLOWING);
  // The card around a button: the largest box without the job tabs or another Open job button.
  const card=e=>{let box=e;while(box.parentElement&&![...open,group].some(other=>other&&other!==e&&box.parentElement.contains(other)))box=box.parentElement;return box;};
  const dated=e=>!!group&&new RegExp('(^|\\D)'+demo.showDate(due)).test(card(e).textContent);
  const start=followup?open.find(dated):open.find(e=>!reminder(e));
  const known=['Active','Upcoming','In review','Past'].some(label=>checked(tab(label)));
  if(group&&!checked(group)&&!(followup&&start&&reminder(start))&&(known||!start))return make(number,'Ecology','Click '+name+' to find the job.',group);
  if(start)return make(number,'Ecology',followup?'Click Open job to see the follow-up inspection.':'Click Open job to see the instructions.',start);
  if(group)return make(number,'Ecology','Loading the job. This takes a moment.',null);
  return make(number,'Ecology','Go back to the job list.',button('Back to jobs','Back'));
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
   if(controls().some(e=>/choose.*photo/i.test(e.getAttribute('aria-label')||text(e))||nameIs(e,'Choose photo')))return make(3,'Plant photo','Click Use sample photo to add a plant photo.','photo');
   if(tab('Identifying')||tab('Identifying plant'))return make(4,'Plant photo','Identifying the plant. This takes a moment.',null);
   return make(3,'Plant photo','Go back to the photo screen to report a plant.',button('Report a plant','Back'));
  }
  if(r.status==='completed'){
   if(user.role!=='management')return role('Management',49,'Case closed. Switch to Management for the report.');
   if(!detail())return openReport(49);
   if(localStorage.getItem('bioguard-demo-guide-pdf:'+r.id))return make(50,'Finished','You finished the demo. Reset it to start again.','reset');
   return make(49,'Closed case','Click Download case report (PDF).',document.querySelector('#detail a[download]'));
  }
  if(!last){
   if(r.status==='closed'||r.status==='cancelled')return make(14,'Closed report','This report is closed. Reset the demo to try the full example.','reset');
   if(user.role!=='management')return role('Management',10,'Report sent. Switch to Management to review it.');
   if(!detail())return openReport(11);
   const confirmBox=[...document.querySelectorAll('input[type="checkbox"]')].find(e=>(/it may be removed at this site/i.test(e.closest('label')?.textContent||'')||e.closest('.confirm-step'))&&visible(e.closest('label')));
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
   if(user.role!=='management')return role('Management',final?45:26,final?'Follow-up sent. Switch to Management to review it.':'Work sent. Switch to Management to review it.');
   if(!detail())return openReport(final?46:27);
   const review=button('Mark inspection reviewed');
   if(review){
    const note=[...document.querySelectorAll('textarea[name^="inspection_review_"]')].find(visible);
    if(empty(note))return make(28,'Review the inspection','Read the inspection result, then click Fill example.',fillButton(),note);
    return make(29,'Review the inspection','Click Mark inspection reviewed.',review);
   }
   const note=field('verification_notes');
   if(empty(note))return make(final?47:30,'Review the work',final?'Check the photo and findings, then click Fill example.':'Check the photos and dates, then click Fill example.',fillButton(),note);
   if(final)return make(48,'Close the case','Click Approve and close to finish the case.',button('Approve and close'));
   return make(31,'Schedule the follow-up','Click Approve and schedule inspection.',button('Approve and schedule inspection'));
  }
  if(last){
   const followup=!!last.followup_of;
   const away=followup?daysTo(last.due_on):0;
   const news=followup&&away>0&&demo.removed(r)&&demo.state.notices.find(n=>n.report_id===r.id&&n.event_key?.startsWith('removed_')&&!n.read_at);
   if(news){
    if(user.role!=='ground')return role('Grounds',32,'Work approved. Switch to Grounds to see the message.');
    const see=button('See my report');
    if(see)return make(33,'Removal message','This message is for the reporter. Click See my report.',see);
    const back=button('Back'),change=button('Change photo');
    if(change)return make(33,'Removal message','Click Change photo to go back to the message.',change);
    return back?make(33,'Removal message','Go back to the first screen to see the message.',back):make(33,'Removal message','Loading the message. This takes a moment.',null);
   }
   if(user.role!=='ecology')return role('Ecology',followup?34:15,followup?'Switch to Ecology for the follow-up inspection.':'Job assigned. Switch to Ecology to do the work.');
   if(away>3)return make(35,'Visit reminder','A reminder shows 3 days before the visit. Click Go to 3 days before.','before');
   if(away>0)return make(36,'Visit reminder','This is the visit reminder. Click Advance to inspection date.','date');
   if(away<0)return make(36,'Visit reminder','The visit is overdue. Click Advance to inspection date to go back.','date');
   const opening=openJob(followup?37:16,followup,last.due_on);if(opening)return opening;
   if(last.status==='assigned')return make(followup?38:17,'Accept the job',followup?'Click Accept job to start the follow-up.':'Read the instructions, then click Accept job.',button('Accept job'));
   if(input('Problem or obstacle'))return make(followup?39:18,'Report a problem','Tell Management what is stopping the work, or go back to the job.',null);
   const send=button('Send to Management');
   if(followup){
    for(const [number,label,message] of [[39,'Not observed','Choose Not observed. The plant has not grown back.'],[40,'Healthy','Choose Healthy for the replacement plants.'],[41,'No','Choose No. There are no other invasive plants nearby.']]){const choice=button(label);if(!checked(choice))return make(number,'Follow-up findings',message,choice);}
    const note=input('Visit note');
    if(empty(note))return make(42,'Follow-up findings','Click Fill example to add a visit note.',fillButton(),note);
    if(!image('Removal or visit evidence preview'))return make(43,'Follow-up photo','Click Use sample photo to add a photo of the site.','photo');
    return make(44,'Send the follow-up','Click Send to Management.',send);
   }
   if(last.inspection&&!last.inspections?.length){
    const none=button('No more plants found'),note=input('Inspection note');
    if(!note||(none&&!checked(none)&&!checked(button('Yes, more plants found'))&&!checked(button('Unable to inspect'))))return make(18,'First inspection','Look around the plant, then choose No more plants found.',none);
    if(empty(note))return make(19,'First inspection','Click Fill example to add an inspection note.',fillButton(),note);
    return make(20,'First inspection','Click Send inspection result.',button('Send inspection result'));
   }
   const both=button('Removal and planting done');
   if(both&&!['Removal and planting done','Removal done, planting pending','Finish planting'].some(label=>checked(button(label))))return make(21,'Removal and planting','Choose Removal and planting done.',both);
   const removed=button('Removal completed as instructed');
   if(removed&&!checked(removed))return make(21,'Removal and planting','Tick Removal completed as instructed.',removed);
   const blank=empty(input('Quantity planted'),input('Visit note'));
   if(blank)return make(22,'Removal and planting','Click Fill example to add the number planted and a note.',fillButton(),blank);
   if(!image('Removal or visit evidence preview')&&!checked(button('Finish planting')))return make(23,'Removal photo','Click Use sample photo to add the removal photo.','photo');
   if(!image('Replanting evidence preview')&&!checked(button('Removal done, planting pending')))return make(24,'Planting photo','Click Use sample photo again to add the planting photo.','photo');
   return make(25,'Send the work','Click Send to Management.',send);
  }
  return make(1,'Explore','Reset the demo to start the example again.','reset');
 }
 function mount(){
  const bar=document.getElementById('demo-toolbar');if(!bar){setTimeout(mount,100);return;}
  const hint=document.getElementById('demo-hint'),show=document.getElementById('demo-show-step'),toggle=document.getElementById('demo-guide-toggle'),badge=document.getElementById('demo-step'),direct=document.getElementById('demo-direct'),fill=document.getElementById('demo-fill'),panel=document.getElementById('demo-panel'),resetButton=document.getElementById('demo-reset');
  // Write only real changes, because the page observer also sees the bar.
  const set=(e,key,value)=>{if(e[key]!==value)e[key]=value;};
  function showDirect(action){
   set(direct,'hidden',!action);set(show,'hidden',!!action||paused);set(fill,'hidden',!!action);
   // The last step shows Reset demo as the main button, so hide the usual one.
   set(resetButton,'hidden',action==='reset');
   if(action&&(direct.dataset.action!==action||direct.dataset.language!==words.language)){direct.dataset.action=action;direct.dataset.language=words.language;direct.textContent=demoT(directLabels[action]);}
  }
  const nameToggle=()=>set(toggle,'textContent',demoT(paused?'Resume guide':'Hide guide'));
  const arrow=document.createElement('div');arrow.id='demo-guide-arrow';arrow.setAttribute('aria-hidden','true');arrow.innerHTML='<svg width="30" height="34" viewBox="0 0 30 34"><path d="M15 2v25M5 19l10 11 10-11" fill="none" stroke="#b45a00" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.append(arrow);
  function position(){
   if(paused||!panel.hidden||!visible(target)){set(arrow,'hidden',true);return;}
   const r=target.getBoundingClientRect(),height=bar.getBoundingClientRect().bottom,inside=!!target.closest('#demo-toolbar');
   if(inside||r.bottom<height+10||r.top>innerHeight-15){set(arrow,'hidden',true);return;}
   set(arrow,'hidden',false);
   const beside=document.elementFromPoint(Math.min(innerWidth-1,r.right+22),r.top+r.height/2)?.closest('button,a,[role="button"]');
   if(innerWidth-r.right>42&&!beside){arrow.style.transform='rotate(90deg)';arrow.style.left=(r.right+6)+'px';arrow.style.top=Math.max(height+3,r.top+r.height/2-17)+'px';}
   else if(r.left>42&&!beside){arrow.style.transform='rotate(-90deg)';arrow.style.left=(r.left-36)+'px';arrow.style.top=Math.max(height+3,r.top+r.height/2-17)+'px';}
   else{arrow.style.transform='none';arrow.style.left=Math.max(8,Math.min(innerWidth-38,r.right-34))+'px';arrow.style.top=Math.max(height+3,r.top-38)+'px';}
  }
  function mark(element){
   if(target!==element){target?.classList.remove('demo-next-target');target=element;}
   if(target&&!target.classList.contains('demo-next-target'))target.classList.add('demo-next-target');
  }
  function update(){
   nameToggle();
   if(paused){mark(null);showDirect(null);set(badge,'hidden',true);set(hint,'textContent',demoT('The guide is hidden. Open Demo controls to resume it.'));position();return;}
   step=next();
   const action=typeof step.element==='string'?step.element:null;showDirect(action);mark(action?direct:step.element||null);
   set(badge,'hidden',false);set(badge,'textContent',demoT('Step {number}',{number:step.number}));set(hint,'textContent',demoT(step.message));
   if(bar.dataset.guideStep!==String(step.number))bar.dataset.guideStep=String(step.number);if(bar.dataset.guidePhase!==step.phase)bar.dataset.guidePhase=step.phase;
   set(show,'disabled',!target);position();
  }
  show.addEventListener('click',()=>{const place=step?.at||target;if(!place)return;place.scrollIntoView({block:'center',inline:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});(place.querySelector('input')||place).focus?.({preventScroll:true});setTimeout(position,400);});
  toggle.addEventListener('click',()=>{paused=!paused;localStorage.setItem('bioguard-demo-guide-paused',paused?'1':'0');update();});
  let timer;const schedule=()=>{clearTimeout(timer);timer=setTimeout(update,100);};
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-selected','aria-checked','aria-pressed','aria-disabled','disabled','hidden']});
  document.addEventListener('input',schedule,true);document.addEventListener('change',schedule,true);document.addEventListener('click',schedule,true);
  document.addEventListener('click',e=>{if(e.target.closest?.('#detail a[download]')&&demo.state.reports[0])localStorage.setItem('bioguard-demo-guide-pdf:'+demo.state.reports[0].id,'1');},true);
  window.addEventListener('bioguard:demo-state',schedule);window.addEventListener('bioguard:demo-language',schedule);window.addEventListener('bioguard:demo-panel',schedule);window.addEventListener('scroll',position,true);window.addEventListener('resize',position);update();
 }
 mount();
})();
