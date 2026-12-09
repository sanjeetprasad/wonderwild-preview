(function(root){
'use strict';
// Original supplementary routines: preserve all five existing daily activities and their saved keys.
const rows=[
{week:30,title:'Find the beginning of a joining story',days:[
 'Use large safe counters with a grown-up. Tell: some birds were on a branch; three arrived; now there are eight. Point to the unknown beginning in box + 3 = 8. Build eight, separate the three arrivals, and explain why the five left represent the beginning, not the ending.',
 'Try a new story: some toy buses waited; two more arrived; now there are nine. Draw the ending group and mark only the arrivals. Say what the box represents before finding it. Put the proposed beginning back into the story and check that beginning plus arrivals matches nine.',
 'A pretend garden had some flowers; four new flowers were planted; now there are twelve. Ask the child to make a model without a worked answer first. Record the first explanation separately from any hint. Discuss why adding four to twelve would not recover the beginning.',
 'Compare two stories using six and two: six shells with two more gives an unknown ending; an unknown beginning with two more gives six. Write both equations and label the box in each. Include a story in which zero objects arrive, and explain what stays the same.',
 'Use the review, then offer an unfamiliar story with buttons: five were added and now there are eleven. Ask what is unknown, how a model helps and how to check. Save the child’s actual explanation and adult support in the existing math note; a correct tap is not an explanation.'
]},
{week:31,title:'Rebuild the beginning of a leaving story',days:[
 'Revisit last week with a joining-start story before showing a model. Then tell: some counters were in a tray; three were moved away; five remain. Model the removed three and remaining five as parts of one beginning group. Label box - 3 = 5 and rebuild the beginning.',
 'Some pretend passengers were on a bus; four left and six stayed. Use two groups for those who left and stayed. Ask what the question asks for before combining the parts. Check the proposed beginning by removing four and confirming that six remain.',
 'Show box - 2 = 7. Ask the child to invent a leaving story that fits it and label beginning, removed and remaining. If they subtract two from seven, use counters to show that seven already describes what remains. Record whether the child revised after a prompt.',
 'Compare a leaving story where no objects leave with one where all leave: box - 0 = 6 and box - 5 = 0. Build each and explain the role of zero. Zero means no objects in that part, not a reason to skip checking the whole story.',
 'Use the review and a new story: some blocks stood on a mat; six were put away and four stayed. Ask for a model and explanation without first showing the operation. Check by acting out the original story; record independent, prompted or modeled reasoning separately.'
]},
{week:32,title:'Which subtraction number is missing?',days:[
 'Compare box - 4 = 7 and 11 - box = 7. Build eleven counters once, then explain how the box changes its job. In the first equation it names the beginning; in the second it names what left. Name the unknown before solving either equation.',
 'Tell a new change-unknown story: twelve paper stars were displayed; some were taken down; eight stayed. Match eight to the starting twelve and identify what left. Check the equation by removing the proposed amount. Avoid treating the remaining eight as the answer to every question.',
 'Switch to a start-unknown story: some boats were at a dock; five left and nine remained. Ask which two known parts can rebuild the beginning. Then compare with fourteen minus box equals nine. Explain the meaning of each number even though the stories share quantities.',
 'Investigate 9 - box = 9 and 9 - box = 0 with counters. Predict what left, then test it. Revisit a joining-start story from week thirty with a different total. Ask for the unknown’s role before selecting a calculation, and keep any adult hints visible in the note.',
 'Use the review, then give two unfamiliar equations, box - 6 = 8 and 14 - box = 8. Ask for two matching stories and models. Do not show worked answers first. Record the first attempt, the role named, checking strategy and any correction as distinct observations.'
]},
{week:33,title:'Choose a strategy for the unknown',days:[
 'Return to joining and leaving stories after a break. Use three counters and a total of ten to make both a joining-start and joining-result question. Draw an empty box exactly where the unknown belongs. Explain how the same numbers can answer different questions.',
 'Sort six short adult-created stories into joining or leaving, then beginning, change or ending unknown. Keep every quantity within twenty and use safe objects. Allow spoken answers or drawings. If sorting needs a model, record supported practice and retry one new story later.',
 'Use the mixed in-app practice, then make an unfamiliar story with paper tickets. Ask the child to point to known quantities, identify the unknown, build a model and check the answer in the original story. A typed number alone does not show the reasoning steps.',
 'Revisit a missing subtraction beginning and a missing removed part using new totals, including a zero boundary. Ask the child to choose counters, a drawing or a related addition fact. Compare strategies without requiring one formal written algorithm or a timed response.',
 'Use the review and a short independent transfer conversation with two new contexts. Record the actual first explanation, how the answer was checked and any adult help. Compare with earlier notes, choose one uncertain unknown position to revisit, and do not treat completion as mastery.'
]}
];
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function tasks(grade,week,day){
 const row=rows.find(r=>r.week===week);
 if(grade!==1||!row||!Number.isInteger(day)||day<0||day>4)return [];
 return [{key:'unknown-practice',title:row.title,text:row.days[day],lesson:day===4?'k1-unknown-review-1-'+week:'k1-unknown-1-'+week}];
}
function render(grade,week,day){
 return tasks(grade,week,day).map(t=>'<section class="panel unknown-daily-practice"><div class="lesson-kicker">SHORT MATH FOLLOW-UP</div><h2>'+esc(t.title)+'</h2><p>Use this in a separate short session after a break, or spread the learning day over more than one day. Keep the original math activity too; repeat with support when needed.</p><p>'+esc(t.text)+'</p><button type="button" class="secondary" data-read-word="'+esc(t.text)+'">Hear these directions</button><button type="button" class="secondary" data-stop-directions>Stop audio</button><button type="button" class="primary" data-lesson="'+t.lesson+'">Open unknown-number practice</button><p>Use the existing Build and explain observation and learning note above, or paper, to record the first response and help separately. This follow-up adds no automatic mastery score or new saved checkmark.</p></section>').join('');
}
root.WonderUnknownPlans={rows,tasks,render};
const plans=root.WonderOpeningMonth;
if(plans&&typeof plans.render==='function'&&!plans.unknownSupplement){
 const originalRender=plans.render;
 plans.render=function(grade,week,day=0,entries={}){return originalRender.call(this,grade,week,day,entries)+render(grade,week,day);};
 plans.unknownSupplement=true;
}
})(globalThis);
