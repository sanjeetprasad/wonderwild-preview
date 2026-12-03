(function(root){
'use strict';
// Original supported inquiry; practice scenarios are not live forecasts or child observations.
// References: NGSS K-ESS3-2/K-ESS2-1; NWS thunderstorm and flood safety information.
const rows=[
{
 week:17,title:'Observe, forecast and ask',
 objective:'Distinguish local weather observations from forecasts and ask a question about how weather information helps people.',
 standard:'K-ESS2-1; K-ESS3-2 (supported observations and questions; educator review pending)',
 teach:'Look at the weather information cards with a grown-up. A weather observation tells what someone noticed at a time and place. A forecast tells what weather may happen later. They are different kinds of information. On a safe day, draw a weather symbol from an adult-approved indoor view and add the day and place. Never look directly at the sun or go outside to check dangerous weather. If an observation is unavailable, mark it missing. Now ask your own question about weather information: what do you wonder? The grown-up can write your words, read a source card and help find an answer. Keep your question separate from the answer and name who helped. These cards are teaching information and fictional practice, not live alerts.',
 activity:'Make a two-part page: What I noticed and What I wonder. Add a dated actual observation or label a fictional example. Ask a question, listen to the adult-read weather information and identify one detail that helps answer it.',
 checks:[
  ['Which sentence describes an observation?',['I saw clouds from our window this morning','Clouds may arrive tomorrow','It will always be cloudy'],0,'The first sentence reports something noticed at a stated time. A forecast describes what may happen later.'],
  ['Why add the day and place to a weather record?',['To change the weather','To show when and where it was noticed','To make every place match'],1,'Weather can differ across times and places. Labels keep a record connected to the observation it describes.'],
  ['You wonder how a weather message can help. What could you do?',['Guess and call it a fact','Copy an answer without asking','Ask a grown-up your question and look at weather information together'],2,'Your own question gives a reason to read or listen to information. A grown-up can help you locate an answer.']
 ],
 writing:[
  'Draw a symbol for a safe actual observation and dictate the day and place. If no observation is available, label the space missing; a practice picture is labeled fictional.',
  'Make two headings with adult help: noticed now and may happen later. Put an adult-provided observation and forecast in their matching places without changing either.',
  'Say a question you have about weather information before hearing a suggested answer. Ask the adult to record your own wording, even if it is not a complete sentence.',
  'After the adult reads a weather information card, draw or dictate one useful detail. Identify which words are yours and which answer the adult helped provide.',
  'Share the question and answer page. Explain whether the source answered all of your question or left something unknown, and keep any help visible in the record.'
 ],
 inquiry:[
  'Open Observe, forecast and ask. Start a weather log from a safe indoor view approved by a grown-up. Record a cloud or rain symbol with a key, day and place.',
  'Add another observation at a similar time if safe. Compare the entries and name a change or similarity; do not fill an unavailable day with an invented condition.',
  'Have an adult read a local forecast or use the labeled fictional weather example. Sort what was observed from what is predicted; neither replaces the other.',
  'Ask your own question about why people read weather information. Listen to a relevant source card, point to an answering detail and tell what still puzzles you.',
  'Use the checks, then explain an observation and a forecast without answer choices. Keep the child question, source answer and adult help as separate evidence.'
 ]
},
{
 week:18,title:'How a forecast helps a community',
 objective:'Ask about a severe-weather forecast and use supplied information to explain how a community can prepare with adult guidance.',
 standard:'K-ESS3-2 (question, information and community purpose; educator review pending)',
 teach:'Read the fictional thunderstorm scenario with a grown-up. The people and message are made up for learning; this is not a forecast for your home. Weather scientists study information to predict weather. Some weather can be dangerous. Knowing what may happen helps people get ready and respond. A grown-up checks current local information and the household or school plan. Ask a question about how the message helps the people in this story. The grown-up reads the source card; tell which detail helps answer you. A forecast is not a promise that a storm will happen at every house. For real weather, stay with trusted adult guidance and follow the approved plan. Do not go outside to test a forecast or act out a storm.',
 activity:'Draw the fictional community before and after it receives the weather information. Ask a question, locate an answering source detail and explain why preparing ahead can help even though a forecast is not a guarantee.',
 checks:[
  ['Why do weather scientists tell communities about possible dangerous weather?',['To help people prepare and respond','To make a storm happen','To promise the same weather at every house'],0,'Weather information can help adults and communities prepare and respond. It does not create weather or guarantee identical conditions.'],
  ['The fictional forecast says a thunderstorm is possible later. What does that mean?',['A storm has already happened everywhere','A storm may happen later, so grown-ups check information and their plan','No one needs any more information'],1,'A forecast concerns possible future weather. Adults use current local information and their approved plan to make decisions.'],
  ['Which question helps us learn from the story?',['What is the nicest crayon color?','Can we make the forecast always right?','How did the weather message help the people get ready?'],2,'This question asks about the purpose of weather information. Look for a source detail about preparing or responding.']
 ],
 writing:[
  'Label a drawing fictional thunderstorm practice. Draw the story community receiving a message, without adding your home address or claiming a storm is happening now.',
  'Dictate your own question about how the weather message helps. Record it before the grown-up reads an answer, and label any suggested question as adult-supported.',
  'Add one source detail after listening to the information card. Use because to connect the message with a preparation described in the fictional story.',
  'Revise a sentence that says a forecast makes weather happen. Write or dictate that information helps people prepare for weather that may happen.',
  'Share the revised page with a partner. Ask the partner what is clear, then add a label separating the child question, source detail and grown-up help.'
 ],
 inquiry:[
  'Open How a forecast helps a community and read the fictional thunderstorm scenario indoors. Identify the story setting and why its message is not a live alert.',
  'Ask what the child wants to know before discussing the card. The adult reads the source information aloud; the child points to or repeats a relevant detail.',
  'Explain how receiving information earlier helps the story community prepare. Distinguish a possible future event from a condition already observed.',
  'With an adult, name a locally relevant weather hazard and ask where grown-ups get current information. Do not assume this fictional place has your local weather.',
  'Use the checks and then explain the forecast purpose in the child’s own words. Record a source-supported answer separately from quiz choices and adult prompting.'
 ]
},
{
 week:19,title:'A new place, a new weather question',
 objective:'Transfer the purpose of weather information to a fictional flood scenario and compare places without assuming identical local hazards.',
 standard:'K-ESS3-2; K-ESS2-1 (supported transfer and place comparison; educator review pending)',
 teach:'Today use the fictional flood scenario instead of the thunderstorm story. This is another made-up community, not a live warning or an actual observation. Ask a new question about how weather information can help people there. A grown-up reads the flood information card and helps you find a useful detail. Flood water can be dangerous; children do not approach it to investigate. In real conditions, follow trusted adults and official local instructions. Compare two dated weather records only when the places and times are labeled. Places can have different weather and different risks. Ask a grown-up which kind of severe weather matters locally; do not assume every place needs the same response. You may draw or speak your answer without writing it alone.',
 activity:'Ask a question for the new fictional place, locate an answer in the flood information and explain a preparation purpose. Keep any actual local record separate from the scenario, and label an unanswered question rather than inventing an answer.',
 checks:[
  ['Two places have different weather records. What can we say?',['Weather can differ between places','One record must be wrong','Every place has the same weather'],0,'Records describe particular places and times. Different places can have different conditions without either record being false.'],
  ['Why might adults read flood information before changing a community plan?',['To turn a drawing into real water','To learn about possible danger and decide how to prepare','To prove all places will flood'],1,'Information helps adults consider possible danger and preparation. The fictional story is not a forecast for every community.'],
  ['A card does not answer your question about your own area. What should you do?',['Invent an answer for your town','Go to flood water and check','Ask a trusted grown-up to help find current local information'],2,'The source may not answer a local question. Keep the question and seek relevant information with a trusted grown-up.']
 ],
 writing:[
  'Draw two labeled practice places and add their supplied weather descriptions. Keep the fictional source label visible and do not use the drawings as actual observations.',
  'Write or dictate a new question for the flood scenario before reading its information card. Retain the child wording and identify any adult-suggested language.',
  'Add an answer with one detail from the adult-read flood source. If the card cannot answer the question, write we still wonder rather than inventing information.',
  'Explain a similarity in why the two story communities use weather information. Add a difference without claiming that their exact plans work for every place.',
  'Prepare a short spoken or drawn message about why local information matters. Use the source label and record adult help separately from an independent explanation.'
 ],
 inquiry:[
  'Open A new place, a new weather question. Present the fictional flood scenario without first supplying its question or answer, allowing a delayed transfer attempt.',
  'Record the child question, then read the relevant information card. Invite the child to connect an answering detail with preparation or response in this new story.',
  'Compare two dated actual reports if available, naming source, place and time. Otherwise compare the labeled fictional cards; do not present them as a local weather log.',
  'Ask a grown-up which severe-weather topic is locally relevant and where current official information can be found. Do not approach flood water or simulate dangerous conditions.',
  'Use the checks and record whether the child independently explained the purpose in the new story, needed a prompt, or needs another practice. This is not a mastery verdict.'
 ]
},
{
 week:20,title:'Explain what weather information can tell us',
 objective:'Use a short observation record carefully and communicate a question, source detail and explanation of why communities use severe-weather forecasts.',
 standard:'K-ESS2-1; K-ESS3-2 (limited-record reasoning and supported explanation; educator review pending)',
 teach:'Gather the weather observations you actually have. Group one feature, such as rain noticed at the observation time. Keep dates, places and missing days visible. A few entries tell about those observations, not a whole season. Now return to a weather question from an earlier week. With a grown-up, choose the information card that can help answer it. Tell a partner your question, the source detail and why that information helps people prepare or respond. If the source does not answer, say what is still unknown. A correct choice in a quiz is different from asking a question and explaining a source. Record adult help honestly. The fictional scenarios remain practice stories; use trusted adults and current official local information for real decisions.',
 activity:'Make a small weather-information display with an actual dated log or labeled fictional example, the child question, an adult-read source detail and the child explanation. Include a missing or unknown detail and a next question.',
 checks:[
  ['A day has no weather observation. What belongs in the record?',['A missing label','A made-up sunny symbol','A copy of yesterday'],0,'A missing day is not evidence of any weather condition. Keeping the gap visible makes the record honest.'],
  ['Rain was noticed on three recorded mornings. What can we conclude?',['The whole season is rainy','Rain was noticed on those three mornings','Every nearby place had rain all day'],1,'The claim must match the recorded days, times and places. A short log cannot establish a whole seasonal pattern.'],
  ['Which explanation connects a forecast with its purpose?',['Forecasts create weather','Forecasts replace grown-ups','Weather information helps a community prepare for possible danger'],2,'A useful explanation connects information with preparation or response. Adults still use current local guidance and their plan.']
 ],
 writing:[
  'Make a picture display of one feature in the available dated observations. Keep missing days visible; label any fictional practice separately from actual records.',
  'Write or dictate one claim that fits the short log and one claim it cannot support. A few rainy observations do not tell the weather for an entire season.',
  'Choose an earlier child question and add a relevant source detail. Identify the information card or adult-selected source, rather than describing a guess as evidence.',
  'Connect the source detail to how a community prepares or responds. Read the explanation back with a grown-up and revise any unsupported promise about future weather.',
  'Share the final page and a new question. Preserve drawings or dictation, identify independent ideas and adult help, and name one part to practise again.'
 ],
 inquiry:[
  'Open Explain what weather information can tell us. Review the available dated log from weeks17–19, keeping missing entries and the observation place visible.',
  'Group a single observed feature using a symbol key. Describe a repeated condition or a change without claiming the short sample establishes a seasonal pattern.',
  'Revisit a child-generated weather question after the intervening practice. Ask the child which information card could help, then read the selected source together.',
  'Invite an explanation without answer choices: what was the question, what did the source say, and how can information help a community? Accept speech, drawing or dictation.',
  'Use the checks alongside the open explanation. Record independent work, prompted work or not-yet-observed performance separately for question, source detail and purpose; plan another supported practice.'
 ]
}
];
const lessons=[];
for(const row of rows){
 const lesson=root.WonderCurriculum?.lessons.find(l=>l.id===`k1-inquiry-0-${row.week}`);
 if(!lesson)continue;
 const questions=row.checks.map(([question,options,answer,explanation])=>({question,options,answer,explanation}));
 Object.assign(lesson,{title:row.title,objective:row.objective,teach:row.teach,activity:row.activity,questions,...questions[0],standard:row.standard,evidencePack:'weather',contentRevision:2,reviewStatus:'educator-review-needed'});
 lessons.push(lesson);
 const unit=root.WonderOpeningMonth?.units?.[0]?.[row.week-1];
 if(unit){unit.writing=row.writing.slice();unit.inquiry=row.inquiry.slice();if(!unit.materials.includes('Weather information route:'))unit.materials+=' Weather information route: supplied weather information cards and fictional practice scenarios, paper and drawing materials; optional adult-selected current local official weather information and existing safe dated observations. No purchase, outdoor investigation, personal address or real weather emergency is required.';}
}
root.WonderWeatherRepair={lessons,weeks:rows.map(row=>row.week)};
})(globalThis);
