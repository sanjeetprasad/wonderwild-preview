(function(root){
'use strict';
const source=Object.freeze({
 title:'Wonderwild fictional warming comparison',
 kind:'fictional teaching scenario',
 authored:'2026-11-13',
 author:'Wonderwild Academy',
 measured:false,
 dataNotice:'All outcomes on these cards are made up for explaining a comparison. They are not measurements, field observations or a test performed by a child. NGSS is the conceptual reference, not the source of these fictional outcomes.',
 references:Object.freeze([
  Object.freeze({title:'NGSS K-PS3-1: sunlight and warming',url:'https://www.nextgenscience.org/pe/k-ps3-1-energy'}),
  Object.freeze({title:'NGSS K-PS3-2: design to reduce warming',url:'https://www.nextgenscience.org/pe/k-ps3-2-energy'})
 ]),
 reviewed:'2026-11-13',
 limitation:'A model story helps practise reasoning. It does not supply actual thermal evidence or demonstrate that a learner conducted an investigation. Real materials, weather, starting conditions and elapsed time can affect an outcome. A darker shadow is not a temperature reading.',
 safety:'Never look directly at the Sun or touch a surface to test whether it is hot. Use the cards indoors if a safe adult-guided investigation is unavailable. No hot lamps, flames or magnifying lenses are needed.'
});
const records=Object.freeze([
 Object.freeze({id:'warming-model-start',title:'Pretend setup: before sunlight',stage:'before',provenance:'fictional teaching scenario',measured:false,
  conditions:'Two matching trays hold equal amounts of the same soil. In this made-up setup, an adult checks that both samples begin at similar warmth.',
  uncovered:'Similar starting warmth',shaded:'Similar starting warmth',
  meaning:'Begin with a comparable starting point. Plan to leave one sample uncovered and shade the other with a card.'}),
 Object.freeze({id:'warming-model-first',title:'Pretend trial: after the same interval',stage:'first',provenance:'fictional teaching scenario',measured:false,
  conditions:'The matching soil samples spend the same interval in sunlight. One is uncovered; an opaque card shades the other. Other conditions are kept similar in the pretend comparison.',
  uncovered:'Warmer than the shaded sample',shaded:'Less warm than the uncovered sample',
  meaning:'In this fictional result, the shaded sample is less warm. It may still have warmed from its starting point; less warm does not mean cold or unchanged.'}),
 Object.freeze({id:'warming-model-retest',title:'Pretend retest: change the shade',stage:'retest',provenance:'fictional teaching scenario',measured:false,
  conditions:'The pretend setup starts again with similar initial warmth. A wider card at the same position covers the shaded sample. Matching samples, sunlight exposure interval and other conditions are kept similar.',
  uncovered:'Warmer than the shaded sample',shaded:'Less warm than the uncovered sample',
  meaning:'The pretend retest again shows shaded less warm than uncovered. That comparison alone does not show that the revised shade is better than the first design.'})
]);
const observationSteps=Object.freeze([
 'A grown-up chooses whether a safe real investigation is suitable. If not, discuss the fictional cards and label the work as model reasoning.',
 'For a real comparison, an adult chooses matching stable trays with equal amounts of the same safe soil, comparable positions and similar starting warmth. Keep samples away from faces and food, and wash hands after handling soil.',
 'An adult handles a suitable thermometer according to its instructions and checks comparable sample locations before and after the same interval. The child must not touch samples to judge heat or look at the Sun. Do not use hot lamps, flames or magnifying lenses.',
 'The child predicts, then compares the adult-reported results using warmer, cooler or about the same. No numeric temperature calculation is required. Record the actual result even when it differs from the pretend cards.',
 'To test a shade revision, agree on the change and compare actual thermal records under similar conditions. Record starting warmth, timing, material and shade coverage; repeat when helpful. Do not claim improvement just because a shadow looks larger.',
 'Save the date, setup drawing, prediction, actual observation, support used and an unanswered question in the grown-up learning notes or on paper. Do not label a fictional card outcome as a learner observation.'
]);
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function diagram(record){
 const after=record.stage!=='before',wide=record.stage==='retest',description=record.title+'. '+record.uncovered+' on the left; '+record.shaded+' on the right. Fictional comparison, not measured data.';
 const sunlight=after?'<circle cx="60" cy="34" r="15" fill="#f2ca58"/><path d="M85 48L115 80M215 48L240 80M335 48L360 80" stroke="#d5a631" stroke-width="3"/>':'';
 const cover=after?'<path d="M'+(wide?280:300)+' 89H'+(wide?475:455)+'" stroke="#457a6b" stroke-width="11"/><path d="M310 92V153M445 92V153" stroke="#457a6b" stroke-width="4"/>':'';
 return '<svg viewBox="0 0 540 230" style="width:100%;max-width:540px;height:auto" role="img" aria-label="'+esc(description)+'">'+sunlight+cover+'<path d="M55 150H235L225 185H65Z" fill="#b99873" stroke="#4e6656" stroke-width="3"/><path d="M290 150H470L460 185H300Z" fill="#b99873" stroke="#4e6656" stroke-width="3"/><text x="145" y="211" text-anchor="middle" fill="#23483c">'+(after?'Uncovered soil':'Soil sample A')+'</text><text x="380" y="211" text-anchor="middle" fill="#23483c">'+(after?'Card-shaded soil':'Soil sample B')+'</text></svg>';
}
function render(){
 const cards=records.map(r=>'<article class="panel warming-card"><p class="small-print"><strong>FICTIONAL TEACHING EXAMPLE · NOT MEASURED</strong></p><h4>'+esc(r.title)+'</h4><p>'+esc(r.conditions)+'</p>'+diagram(r)+'<ul><li><strong>'+ (r.stage==='before'?'Sample A':'Uncovered sample')+':</strong> '+esc(r.uncovered)+'.</li><li><strong>'+(r.stage==='before'?'Sample B':'Card-shaded sample')+':</strong> '+esc(r.shaded)+'.</li></ul><p>'+esc(r.meaning)+'</p></article>').join('');
 const links=source.references.map(r=>'<a href="'+r.url+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a>').join(' · ');
 return '<section class="warming-evidence" aria-label="Fictional warming comparison and actual observation guidance"><div class="lesson-kicker">MODEL · COMPARE · ASK</div><h3>Sunlight, shade and warmth</h3><p><strong>These are made-up teaching cards, not actual observations.</strong> They help us think about how to compare warmth. They do not tell us what happened in your own investigation.</p>'+cards+'<p><strong>Discuss:</strong> In the pretend trial, which sample is less warm? What was kept similar? What real information would we need before saying that a revised shade works better?</p><p><strong>Light and warmth are different evidence:</strong> A card can show where light is blocked. We still need a suitable adult-handled temperature check to compare warmth.</p><p>'+esc(source.safety)+'</p><details class="warming-observation"><summary>Grown-up: collect actual observations separately</summary><ol>'+observationSteps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol><p>Adult support and actual evidence should be recorded separately from correct quiz answers. A short model comparison is partial practice, not proof of completing either science performance expectation.</p></details><details class="warming-source"><summary>Source, model status and limits</summary><p>'+esc(source.title)+', authored '+source.authored+'. '+esc(source.dataNotice)+'</p><p>'+esc(source.limitation)+'</p><p>Conceptual references checked '+source.reviewed+': '+links+'. Kindergarten comparison uses qualitative warmer/cooler language. These references do not validate the fictional card outcomes or a learner’s performance.</p></details></section>';
}
root.WonderWarmingEvidence={records,source,observationSteps,render,diagram};
})(globalThis);
