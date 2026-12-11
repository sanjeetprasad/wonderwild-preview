(function(root){
'use strict';
if(root.WonderCountPlans)return;
const rows=[
{week:13,title:'Count once and make a requested group',days:[
 'Use a small line of safe counters first. Point once to each while saying number names. Ask how many there are after the last count. Record the first spoken answer before modeling; slowly increase the group toward twenty when appropriate.',
 'Arrange the same objects in rows. Have the child choose a path and count once per object. Compare the total with the earlier line without adding or removing objects. Note skipped or repeated objects and the support that helped.',
 'Show a numeral from one to twenty and ask the child to select exactly that many counters on the in-app board or from safe objects. Do not announce each selection count first. Preserve the first checked amount separately from a supported retry.',
 'Ask the child to make a new requested group and explain when to stop. On paper, invite writing its numeral; a grown-up records numeral formation separately from quantity matching and typing. Include zero as an empty group and a written zero.',
 'Use the review, then a new line or array after a break. Record one-to-one counting, final-number meaning and exact count-out separately. A completed lesson is not proof of independent performance; choose an uncertain step to revisit.'
]},
{week:14,title:'Count a circle without going twice',days:[
 'Make a circle with a few safe counters. Choose a starting object and mark it with a nearby paper marker. Count around once and stop when reaching the start again. Ask the child to explain how the marker helped avoid counting twice.',
 'Increase a circular group toward twenty as appropriate. Ask the child to use a remembered start or a removable marker. Record the actual first total and any prompt, then check together. The goal is an organized count rather than speed.',
 'Move an already counted line into a circle without adding or removing. Ask whether the number changes before recounting. Hear the child’s explanation and record prediction separately from the check, including uncertainty.',
 'Give a different numeral from one to twenty. Have the child choose that many objects using the count-out board or safe objects. Rearrange the chosen group in a circle and recount once; describe what changed and what remained the same.',
 'Use the review and revisit an unfamiliar circle after a delay. Invite a numeral written on paper and observe it separately. Preserve the child’s starting strategy, first count, independent or prompted support, and a next practice target.'
]},
{week:15,title:'Organize a scattered group',days:[
 'Scatter no more than ten safe objects on a mat. Ask for a counting plan before offering help. The child can follow a path or move each counted object into a separate area. Record the first strategy and count, then model if needed.',
 'Try another scattered arrangement with the same number. Check that every object receives one number name. If the child loses their place, support a restart with a clearer path; keep the first response and the later correction separate.',
 'Choose exactly a requested number from one to twenty on the count-out board or using objects. Keep this count-out task distinct from scattered-set counting, which stays within ten. Ask what tells the child when to stop selecting.',
 'Spread six or another familiar group of up to ten farther apart without adding any. Ask whether farther apart means more. Recount or match each object to its earlier partner to check, and record the explanation rather than only a yes/no response.',
 'Use the review, then a new scattered arrangement after a break. Ask for a requested collection and a separately written numeral. Record counting, producing the group and writing independently, with adult prompts visible in the notes.'
]},
{week:16,title:'Transfer and revisit counting strategies',days:[
 'Return to a new line and array through twenty. Ask the child to choose a counting path before receiving a model. Record actual one-to-one counting and final total, then discuss how the same strategy works across both arrangements.',
 'Mix a circle through twenty and a scattered group through ten. Ask what strategy fits each one. Keep quantity within these limits and allow physical or tactile objects when pictures are unsuitable. Explain that a new shape does not add objects.',
 'Present two unfamiliar numeral requests from one to twenty on separate trials. Count out each amount with the board or objects. Keep the first checked amount and the support needed; clear the board between trials without treating retries as first attempts.',
 'Revisit after a break with an unfamiliar arrangement and a different requested quantity. Invite the child to write the numeral on paper. A grown-up observes symbol formation separately from matching quantity; no automated handwriting claim is made.',
 'Use the review and an untimed transfer conversation: count a group, make a requested set, explain a rearrangement and write a numeral. Record each performance and help separately. Choose a specific next practice step instead of marking the whole domain mastered.'
]}
];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function tasks(grade,week,day){const row=rows.find(r=>r.week===week);if(grade!==0||!row||!Number.isInteger(day)||day<0||day>4)return [];return [{key:'count-arrangement-practice',title:row.title,text:row.days[day],lesson:day===4?'k1-count-review-0-'+week:'k1-count-0-'+week}];}
function render(grade,week,day){return tasks(grade,week,day).map(t=>'<section class="panel count-daily-practice"><div class="lesson-kicker">SHORT COUNTING FOLLOW-UP</div><h2>'+esc(t.title)+'</h2><p>Keep the original math activity. Use this follow-up in a separate short session after a break, or spread the day over more than one day.</p><p>'+esc(t.text)+'</p><button type="button" class="secondary" data-read-word="'+esc(t.text)+'">Hear these directions</button><button type="button" class="secondary" data-stop-directions>Stop audio</button><button type="button" class="primary" data-lesson="'+t.lesson+'">Open counting practice</button><p>Use the existing Build and explain observation and learning note above, or paper. Record first response, retry and adult help separately. Button selection does not assess handwriting. This follow-up adds no automatic mastery score or new saved checkmark.</p></section>').join('');}
root.WonderCountPlans={rows,tasks,render};const plans=root.WonderOpeningMonth;
if(plans&&typeof plans.render==='function'&&!plans.countSupplement){const original=plans.render;plans.render=function(grade,week,day=0,entries={}){return original.call(this,grade,week,day,entries)+render(grade,week,day);};plans.countSupplement=true;}
})(globalThis);
