(function(root){
'use strict';
const references=Object.freeze([
 Object.freeze({id:'ngss',title:'NGSS K-ESS3-2: weather questions and community preparation',url:'https://www.nextgenscience.org/pe/k-ess3-2-earth-and-human-activity'}),
 Object.freeze({id:'storm',title:'National Weather Service: preparing for thunderstorms',url:'https://www.weather.gov/safety/thunderstorm-prepare'}),
 Object.freeze({id:'flood',title:'National Weather Service: before a flood',url:'https://www.weather.gov/safety/flood-before'}),
 Object.freeze({id:'water',title:'National Weather Service: during a flood',url:'https://www.weather.gov/safety/flood-during'})
]);
const source=Object.freeze({title:'Wonderwild weather questions and preparation cards',author:'Wonderwild Academy',authored:'2026-12-03',reviewed:'2026-12-03',kind:'fictional classroom scenarios informed by public safety sources',live:false,references,
 notice:'These are made-up classroom stories, not live forecasts, warnings, measurements or records of a child taking action.',
 limitation:'The cards practise asking a question and using information. They cannot tell you today’s weather, select your local emergency plan or establish a learner’s performance. Real alerts and approved household or school instructions come from trusted adults and local authorities.'});
const records=Object.freeze([
 Object.freeze({id:'weather-now-later',title:'What can we tell?',kind:'observation-and-forecast',fictional:true,sourceId:'ngss',
  story:'In our pretend story, Jo sees clouds now. A grown-up reads a forecast saying storms may come later.',
  question:'Does seeing a cloud tell us for sure what will happen later?',
  answer:'No. Clouds seen now are an observation. A forecast tells what may happen later. It is not a promise.',
  reason:'Weather information helps people decide how to get ready. One observation alone does not settle what will happen next.'}),
 Object.freeze({id:'weather-storm-plan',title:'A plan for the class',kind:'thunderstorm',fictional:true,sourceId:'storm',
  story:'In this pretend class, a grown-up reads that strong storms are possible. The class has an outdoor activity planned.',
  question:'Why does the grown-up check the forecast before our activity?',
  answer:'It helps the grown-up prepare and follow the school’s approved weather plan. The class may need to change its activity.',
  reason:'NWS advises checking forecasts and practising a severe-weather plan. Children ask a trusted grown-up and follow that grown-up’s directions.'}),
 Object.freeze({id:'weather-flood-transfer',title:'A different weather question',kind:'flood',fictional:true,sourceId:'flood',
  story:'On a different pretend day, a grown-up reads that flooding may affect the community. A family has a trip planned.',
  question:'How can weather information help this family get ready?',
  answer:'The grown-up checks official local information and the family’s approved plan before deciding what to do. Children stay with their trusted grown-up and follow directions.',
  reason:'NWS explains that planning ahead matters for floods and that some floods develop quickly. Stay away from floodwater. These cards do not choose a route or a shelter.'})
]);
const questionSteps=Object.freeze([
 'Choose one pretend card with a grown-up. The grown-up reads the story aloud. First say or point to what is happening now and what the forecast says may happen later.',
 'Ask your own question about how the forecast helps people prepare. You can speak, draw, gesture or dictate. If needed, use “Why do we…?” or “How does knowing… help?” Label a supplied question as a prompt rather than your own independent question.',
 'Ask the grown-up to read the answer and source note. Tell which information helps answer your question. It is okay to say that the card does not answer it; the adult can consult an appropriate official source.',
 'Explain how the information could help people prepare or respond. Do not practise going outdoors in dangerous weather. This is classroom discussion, not an emergency drill or a live alert.',
 'On a later day, use a different card without showing its model question or answer first. Ask a new question, obtain adult-read information and explain one useful action by the grown-ups. Record support separately.'
]);
const rubric=Object.freeze([
 Object.freeze({skill:'Question',evidence:'Record the child’s actual spoken, drawn or gestured question, or record that an adult supplied a prompt. Do not replace it with a model question.'}),
 Object.freeze({skill:'Information',evidence:'Record the source or card the adult read and the detail the child selected. Keep the adult’s answer separate from the child’s response.'}),
 Object.freeze({skill:'Purpose',evidence:'Record the child’s explanation of how weather information helps a community prepare or respond, including uncertainty or an unanswered question.'}),
 Object.freeze({skill:'Support and transfer',evidence:'Record independent response, prompt, adult model or not yet observed, plus date and scenario. A quiz score or viewing these cards is not evidence that the child asked a question or followed a real plan.'})
]);
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function diagram(record){
 const water=record.kind==='flood',cloud='<path d="M45 70c-20-2-23-30-4-37 4-25 39-28 48-7 24-7 40 12 32 29-3 10-13 15-25 15Z" fill="#b9d8e4" stroke="#44717c" stroke-width="3"/>';
 return '<svg viewBox="0 0 320 125" style="width:100%;max-width:320px;height:auto" role="img" aria-label="'+esc(water?'A rain cloud and a grown-up’s plan card. Symbolic drawing, not a weather map.':'A cloud and a grown-up’s plan card. Symbolic drawing, not a forecast.')+'">'+cloud+(water?'<path d="M43 85l-5 10m32-10-5 10m32-10-5 10M20 110q15-12 30 0t30 0t30 0" stroke="#4d8cad" stroke-width="4" fill="none"/>':'<circle cx="110" cy="24" r="13" fill="#edc765"/>')+'<path d="M145 61h28m-9-9 10 9-10 9" fill="none" stroke="#497965" stroke-width="4"/><rect x="192" y="17" width="96" height="91" rx="10" fill="#fff8db" stroke="#497965" stroke-width="3"/><path d="M210 40h58m-58 19h46m-46 19h58" stroke="#8c9b71" stroke-width="4"/><text x="240" y="100" text-anchor="middle" font-size="14" fill="#254f40">Ask + plan</text></svg>';
}
function render(){
 const cards=records.map(r=>'<article class="panel weather-card"><p class="small-print"><strong>PRETEND STORY · NOT LIVE WEATHER</strong></p><h4>'+esc(r.title)+'</h4>'+diagram(r)+'<p>'+esc(r.story)+'</p><p><strong>Your turn:</strong> What would you ask a grown-up?</p><details><summary>Grown-up: read a model question and answer</summary><p><strong>Question:</strong> '+esc(r.question)+'</p><p><strong>Adult-read answer:</strong> '+esc(r.answer)+'</p><p>'+esc(r.reason)+'</p></details></article>').join('');
 const links=references.map(r=>'<a href="'+r.url+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a>').join(' · ');
 return '<section class="weather-evidence" aria-label="Pretend weather stories for asking questions"><div class="lesson-kicker">NOTICE · ASK · GET READY</div><h3>Why do grown-ups check the weather?</h3><p><strong>These stories are pretend. They are not live weather alerts.</strong> Ask a question. Listen to information. Tell how it helps people get ready.</p>'+cards+'<details><summary>Grown-up: support a question and a new scenario</summary><ol>'+questionSteps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><p>For local relevance, a trusted adult chooses which kind of severe weather matters in the child’s region and reads a suitable current official source. Keep household routes, names, addresses and emergency contacts out of app notes. No location input is requested or stored by this pack. If neither example fits, use an adult-selected local example and label its source; the app has not verified that adaptation.</p><p>Use the household or school’s approved plan and official local instructions. This lesson does not replace them. Children do not collect weather observations outdoors during dangerous conditions.</p></details><details><summary>Grown-up: observation guide, not a mastery score</summary><ul>'+rubric.map(r=>'<li><strong>'+esc(r.skill)+':</strong> '+esc(r.evidence)+'</li>').join('')+'</ul><p>Use paper or the existing learning notes. This pack does not automatically record a child’s questions or assess pronunciation.</p></details><details><summary>Sources and limits</summary><p>'+esc(source.notice)+' '+esc(source.limitation)+'</p><p>Original Wonderwild text and drawings. Public references checked '+source.reviewed+': '+links+'. Source review is not educator approval. Supplied practice contributes to K-ESS3-2; local transfer and observed questioning still require adult/educator review.</p></details></section>';
}
root.WonderWeatherEvidence={source,records,questionSteps,rubric,diagram,render};
})(globalThis);
