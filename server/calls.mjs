import {uid,now,transaction,reindex} from './db.mjs';
import {formatPhone,CALL_OUTCOMES,CALL_RESULTS,CALL_NEXT_PICKS,BOOKING_URL,addDays,workday,resultDays,validDate,todayBerlin} from '../src/domain.ts';
import {claimOnCall} from './leads.mjs';
import {Problem,getOrg,contacts,createOrg,addContact,audit,addActivity,assertVersion,followUpTime,setFollowUpTime,plannedCall,applyCallResult,callOutcome,TALKED} from './crm.mjs';
const field=(v,max=1000)=>{if(typeof v!=='string'||v.length>max||v.includes('\0'))throw new Problem('Invalid field.');return v.trim();};
export const dialNumber=value=>{const s=formatPhone(field(value,100)).replace(/[^+\d]/g,'');if(!/^\+?\d{6,15}$/.test(s))throw new Problem('Check the phone number.');return s;};
export function mergePhones(db,user,orgId,contact,phones){
 if(!Array.isArray(phones)||phones.length>10)throw new Problem('Check phone numbers.');
 let changed=false;
 for(const raw of phones){const number=dialNumber(raw);if(contact.telefone.some(p=>{try{return dialNumber(p)===number;}catch{return false;}}))continue;
 db.prepare("INSERT OR IGNORE INTO contact_addresses VALUES(?,?,'phone',?,?)").run(uid(),contact.id,formatPhone(field(raw,100)),contact.telefone.length);contact.telefone.push(formatPhone(raw));changed=true;}
 if(changed){audit(db,orgId,user,'contact_phone',{contactId:contact.id,phones});for(const row of db.prepare('SELECT organisation_id FROM organisation_contacts WHERE contact_id=?').all(contact.id)){db.prepare('UPDATE organisations SET version=version+1,updated_at=? WHERE id=?').run(now(),row.organisation_id);reindex(db,row.organisation_id);}}
}
export function prepareCall(db,user,b,{participant=null}={}){
 const {requestId,startedAt}=callTime(b);
 return transaction(db,()=>{
 const prior=db.prepare('SELECT * FROM call_attempts WHERE id=?').get(requestId);if(prior){if(prior.user_id!==user.id)throw new Problem('Call not found.',404);return callView(db,prior);}
 // One call at a time. An older open call without a note was left behind (a closed tab, an unanswered dial) and gives way;
 // one with a note is kept, and its card is shown instead.
 giveWay(db,user);
 const phone=field(b.phone,100),dial=dialNumber(phone);
 let id=b.organisationId;
 if(!id){if(!participant||!b.newOrganisation)throw new Problem('Select or create an organisation before calling.');const name=field(b.newOrganisation,500);if(!name)throw new Problem('Organisation name required.');id=db.prepare('SELECT id FROM organisations WHERE name=? COLLATE NOCASE').get(name)?.id||createOrg(db,user,name,b.owner).id;}
 else {getOrg(db,id);if(participant)assertVersion(getOrg(db,id),b.version);}
 let contact=contacts(db,id).find(c=>c.id===b.contactId);
 if(participant){const matches=contacts(db,id).filter(c=>c.e_mails.some(e=>e.toLowerCase()===participant.email));if(matches.length>1)throw new Problem('Several contacts share this address. Resolve this in the CRM first.');contact=matches[0];if(!contact){const cid=addContact(db,id,{name:participant.name,e_mails:[participant.email]});contact=contacts(db,id).find(c=>c.id===cid);audit(db,id,user,'contact_create',{contactId:cid,via:'call'});}mergePhones(db,user,id,contact,[phone]);}
 if(!contact||!contact.telefone.some(p=>{try{return dialNumber(p)===dial;}catch{return false;}}))throw new Problem('Save this contact and phone number under the organisation before calling.');
 const source=b.messageId||null;if(source&&!db.prepare('SELECT 1 FROM activities WHERE message_id=? AND organisation_id=?').get(source,id))throw new Problem('Email does not belong to this organisation.');
 const row={id:requestId,user_id:user.id,organisation_id:id,contact_id:contact.id,phone,started_at:startedAt,source_message_id:source};
 db.prepare('INSERT INTO call_attempts(id,user_id,organisation_id,contact_id,phone,started_at,source_message_id,activity_id) VALUES(?,?,?,?,?,?,?,NULL)').run(row.id,row.user_id,id,contact.id,phone,row.started_at,source);reindex(db,id);return callView(db,row);
 });
}
function giveWay(db,user){const open=openAttempt(db,user);if(open){if((db.prepare('SELECT notes FROM call_drafts WHERE call_id=?').get(open.id)?.notes||'').trim())throw new Problem('Another call with a note is still open. Save or discard it first.',409);db.prepare('DELETE FROM call_attempts WHERE id=?').run(open.id);}}
const callTime=b=>{const requestId=field(b.requestId,36),startedAt=field(b.startedAt,50);if(!/^[a-f0-9-]{36}$/.test(requestId))throw new Problem('Invalid request ID.');if(!/^\d{4}-\d{2}-\d{2}T.*Z$/.test(startedAt)||!Number.isFinite(Date.parse(startedAt))||Date.parse(startedAt)>Date.now()+300000)throw new Problem('Check call time.');return{requestId,startedAt:new Date(startedAt).toISOString()};};
// An organisation created during a call was set up in a hurry: like a call that needs an email, it waits in Prüfen until someone checks it.
export const NEW_FROM_CALL='Neu aus Anruf angelegt · Daten prüfen';
// A call that reached the user, logged from the phone app while it runs. The caller may be new: the organisation and the contact
// can be created on the spot, and the number is optional because the phone app cannot read it.
export function startIncoming(db,user,b){
 const {requestId,startedAt}=callTime(b);
 return transaction(db,()=>{
 const prior=db.prepare('SELECT * FROM call_attempts WHERE id=?').get(requestId);if(prior){if(prior.user_id!==user.id)throw new Problem('Call not found.',404);return callView(db,prior);}
 giveWay(db,user);
 const phone=b.phone?formatPhone(field(b.phone,100)):'';if(phone)dialNumber(phone);
 let id=b.organisationId,changed=false;
 if(id)getOrg(db,id);
 else{const name=field(b.newOrganisation||'',500);if(!name)throw new Problem('Organisation auswählen oder neu anlegen.');if(db.prepare('SELECT 1 FROM organisations WHERE name=? COLLATE NOCASE').get(name))throw new Problem('Diese Organisation gibt es schon. Bitte in der Suche auswählen.',409,'duplicate');id=createOrg(db,user,name).id;db.prepare('INSERT INTO review_issues VALUES(?,?,?,NULL)').run(uid(),id,NEW_FROM_CALL);}
 const all=contacts(db,id);let contact=null;
 if(b.contactId){contact=all.find(c=>c.id===b.contactId);if(!contact)throw new Problem('Contact does not belong to this organisation.',404);if(phone){mergePhones(db,user,id,contact,[phone]);}}
 else{const name=field(b.contactName||'',300);if(!name&&!phone)throw new Problem('Name oder Nummer des Anrufers angeben.');const cid=addContact(db,id,{name,telefone:phone?[phone]:[]},!all.length);contact=contacts(db,id).find(c=>c.id===cid);audit(db,id,user,'contact_create',{contactId:cid,via:'incoming_call'});changed=true;}
 if(changed)db.prepare('UPDATE organisations SET version=version+1,updated_at=? WHERE id=?').run(now(),id);
 const row={id:requestId,user_id:user.id,organisation_id:id,contact_id:contact.id,phone,started_at:startedAt,source_message_id:null,direction:'in'};
 db.prepare("INSERT INTO call_attempts(id,user_id,organisation_id,contact_id,phone,started_at,source_message_id,activity_id,direction) VALUES(?,?,?,?,?,?,NULL,NULL,'in')").run(row.id,row.user_id,id,contact.id,phone,startedAt);reindex(db,id);return callView(db,row);
 });
}
// Everything the call card needs to show or resume a call, so the CRM, the extension and the phone app render the same choices:
// `results` and `nextPicks` for the card that picks a result and the next call, then saves (0.3.16 on). `outcomes` keeps the one-tap
// buttons of older cards: "Speichern" logs a plain conversation and changes no follow-up, "Kein Interesse" is still accepted.
const SAVE={key:'talked',label:'Speichern',next:'Geplanter Anruf bleibt'};
const OUTCOMES=[...Object.entries(CALL_OUTCOMES).filter(([key])=>key!=='no_interest').map(([key,o])=>({key,label:o.label,next:o.next})),SAVE];
// A call that came in was answered: "Nicht erreicht" does not apply.
const INCOMING=[SAVE,...OUTCOMES.filter(o=>o.key!=='not_reached'&&o.key!=='talked')];
const safeDial=p=>{try{return p?dialNumber(p):'';}catch{return'';}};
const RESULTS=CALL_RESULTS.map(({key,label,days})=>({key,label,days}));
// Result `days` count from today and skip the weekend, so cards that add them to today themselves land on a workday too.
function callView(db,r){const o=getOrg(db,r.organisation_id),today=todayBerlin();const results=RESULTS.map(x=>x.days?{...x,days:resultDays(x.days,today)}:x);return{results:r.direction==='in'?results.filter(x=>x.key!=='not_reached'):results,nextPicks:CALL_NEXT_PICKS.map(([label,pick])=>({label,date:pick(today)})),today,callId:r.id,organisation:{id:o.id,name:o.name,version:String(o.version)},contact:contacts(db,o.id).find(c=>c.id===r.contact_id),phone:r.phone,dial:safeDial(r.phone),direction:r.direction==='in'?'in':'out',startedAt:r.started_at,notes:db.prepare('SELECT notes FROM call_drafts WHERE call_id=?').get(r.id)?.notes||'',outcomes:r.direction==='in'?INCOMING:OUTCOMES,bookingUrl:BOOKING_URL,...plannedCall(db,o.id)};}
// An unsaved call from the last twelve hours is still open; older attempts were abandoned and are left alone.
const openAttempt=(db,user)=>db.prepare('SELECT * FROM call_attempts WHERE user_id=? AND activity_id IS NULL AND started_at>? ORDER BY started_at DESC LIMIT 1').get(user.id,new Date(Date.now()-12*3600000).toISOString());
export function openCall(db,user){const row=openAttempt(db,user);return{call:row?callView(db,row):null};}
// The note is kept while the call runs, so a closed tab or window loses nothing and another surface can resume it.
export function draftCall(db,user,b){
 const call=db.prepare('SELECT * FROM call_attempts WHERE id=? AND user_id=?').get(field(b.callId,36),user.id);if(!call)throw new Problem('Call not found.',404);if(call.activity_id)return{saved:false,closed:true};
 db.prepare('INSERT INTO call_drafts VALUES(?,?,?) ON CONFLICT(call_id) DO UPDATE SET notes=excluded.notes,updated_at=excluded.updated_at').run(call.id,field(b.notes,12000),now());return{saved:true};
}
export function saveCall(db,user,b){return transaction(db,()=>{
 const call=db.prepare('SELECT * FROM call_attempts WHERE id=? AND user_id=?').get(field(b.callId,36),user.id);if(!call)throw new Problem('Call not found.',404);if(call.activity_id)return{saved:true,duplicate:true,organisation:{id:call.organisation_id,version:String(getOrg(db,call.organisation_id).version)}};
 const note=field(b.notes||'',12000),date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(call.started_at));
 const incoming=call.direction==='in';if(b.outcome!=null&&!callOutcome(b.outcome))throw new Problem('Unknown call result.');const outcome=b.outcome==null?null:callOutcome(b.outcome);
 const planned=db.prepare('SELECT due_date FROM followups WHERE organisation_id=? AND completed_at IS NULL').get(call.organisation_id)?.due_date;
 let due,time='',keep=false;
 if(b.next!==undefined){
  // The card picks the result and the next call separately: keep the planned call, a new date (with an optional time) or none.
  if(!outcome||!CALL_RESULTS.some(r=>r.key===b.outcome))throw new Problem('Choose the call result.');
  const next=b.next;if(!next||!['keep','date','none'].includes(next.kind))throw new Problem('Choose the next call.');
  if(next.kind==='date'){due=field(next.date,10);if(!validDate(due)||due<todayBerlin())throw new Problem('Check the call-back date.');time=followUpTime(next.time);}
  else if(next.kind==='none')due='';
  else keep=!!planned;
 }else if(outcome?.days!=null){
  // Older cards: one tap sets the result's own date; "Später anrufen" brings a picked date and time, "Behalten" keeps a planned call ahead.
  due=b.outcome==='callback'&&b.callbackDate?field(b.callbackDate,10):workday(addDays(todayBerlin(),outcome.days));if(!validDate(due)||due<todayBerlin())throw new Problem('Check the call-back date.');
  time=b.outcome==='callback'?followUpTime(b.callbackTime):'';
  if(b.keepFollowUp===true&&b.outcome!=='callback'&&!!planned&&planned>todayBerlin()){keep=true;due=undefined;}
 }
 const aid=addActivity(db,call.organisation_id,user,{type:outcome?'Anruf · '+outcome.label:'Anruf gestartet',text:(incoming?'Eingehender Anruf · ':'')+(note||(outcome?outcome.label:'Anruf gestartet · keine Notiz')),date,contacted:!!outcome?.contacted});
 if(outcome){applyCallResult(db,user,call.organisation_id,outcome,due);if(due!==undefined)setFollowUpTime(db,call.organisation_id,due?time:'');}
 db.prepare('INSERT INTO activity_contacts VALUES(?,?)').run(aid,call.contact_id);db.prepare('UPDATE call_attempts SET activity_id=? WHERE id=?').run(aid,call.id);db.prepare('DELETE FROM call_drafts WHERE call_id=?').run(call.id);
 audit(db,call.organisation_id,user,'call',{activityId:aid,outcome:b.outcome??null,due:due===undefined?null:due||'',...(time?{time}:{}),...(keep?{keptFollowUp:planned}:{}),contactId:call.contact_id,phone:call.phone,startedAt:call.started_at,sourceMessageId:call.source_message_id,direction:call.direction});
 claimOnCall(db,user,call.organisation_id);
 db.prepare('UPDATE organisations SET version=version+1,updated_at=? WHERE id=?').run(now(),call.organisation_id);reindex(db,call.organisation_id);return{saved:true,organisation:{id:call.organisation_id,version:String(getOrg(db,call.organisation_id).version)}};
 });}
export function cancelCall(db,user,b){const call=db.prepare('SELECT * FROM call_attempts WHERE id=?').get(field(b.callId,36));if(!call)return{cancelled:true};if(call.user_id!==user.id)throw new Problem('Call not found.',404);if(call.activity_id)throw new Problem('This call has already been saved.');db.prepare('DELETE FROM call_attempts WHERE id=? AND activity_id IS NULL').run(call.id);return{cancelled:true};}
