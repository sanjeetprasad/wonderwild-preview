(function(root){
'use strict';
// Original scaffold; fixed IDs retain completed progress. Thermal evidence differs from shadow visibility.
// Primary references: https://www.nextgenscience.org/pe/k-ps3-1-energy and https://www.nextgenscience.org/pe/k-ps3-2-energy
const rows=[
  {
    "week": 21,
    "title": "Observe sunlight and warming",
    "objective": "Use adult-supported thermal observations to compare warming of similar sunlit and shaded soil samples.",
    "standard": "K-PS3-1 (supported relative thermal observations; educator review pending)",
    "teach": "With a grown-up, choose either the warming evidence cards or a safe actual observation. The cards are a fictional teaching example, not measured data or observations made by this child. For an actual observation, an adult selects two matching trays with equal amounts of the same soil at similar starting warmth. The adult uses a suitable thermometer consistently to check before and after the same short interval, with one tray in sunlight and one under a stable card shade. The child observes and describes warmer, cooler or no clear difference; number reading is not required. Children do not touch samples to test heat, handle a hot object or look directly at the sun. Use no heat lamps or magnifying lenses. If suitable equipment or safe conditions are unavailable, use the clearly labeled fictional cards and record model reasoning only. A shadow shows blocked light, not a temperature result.",
    "activity": "Draw the starting setup and record the adult-reported comparison before and after, including no clear difference if that is the result. Label the route actual observation or fictional example and identify adult support; do not turn a fictional result into a learner observation.",
    "checks": [
      [
        "What is needed to claim that a sample became warmer in a real test?",
        [
          "A suitable adult-supported thermal comparison before and after",
          "Only a dark shadow",
          "The color of the tray"
        ],
        0,
        "A thermal comparison provides warming evidence. A shadow or color alone does not report temperature change."
      ],
      [
        "How are the supplied warming cards labeled?",
        [
          "As this child\u2019s measurements",
          "As a fictional teaching example",
          "As guaranteed results for every day"
        ],
        1,
        "The cards are made-up example records for reasoning, not actual measurements or the child\u2019s observations."
      ],
      [
        "How should a child check whether soil might be hot?",
        [
          "Touch it quickly",
          "Look directly at the sun",
          "Leave measurement and handling to the grown-up"
        ],
        2,
        "The adult handles suitable equipment and samples. Children should not touch potentially hot surfaces to test them."
      ]
    ],
    "writing": [
      "Draw the two matching soil trays or the supplied example setup. Label which route you are using: actual adult-supported observation or fictional teaching example.",
      "Add a starting-warmth note from the adult\u2019s appropriate measurement, or copy the fictional card\u2019s stated starting condition while keeping its source label visible.",
      "Record the later relative thermal result with warmer, cooler or no clear difference. If using the cards, label the statement as a result in the fictional example.",
      "Write or dictate why a shadow alone cannot tell whether the soil is cooler. Point to the separate thermal comparison needed to support that claim.",
      "Share the drawing, route and result with a partner. Record adult scribing and measurement help; do not present a supplied fictional comparison as your own experiment."
    ],
    "inquiry": [
      "Open Observe sunlight and warming and review the warming evidence cards with a grown-up. Identify their fictional label before using them to discuss a possible test.",
      "For an actual route, the adult checks equipment and conditions, then prepares matching soil trays at similar starting warmth. Otherwise stay with the labeled example route.",
      "The adult places one tray in sunlight and one under a stable shade for the same interval, using suitable measurement consistently. Children do not touch heat-test surfaces or look at the sun.",
      "Compare before and after evidence with adult help, or interpret the example cards. Accept an unexpected result or no clear difference rather than replacing it with a hoped-for result.",
      "Use the three checks and explain which evidence concerns blocked light and which concerns warmth. Record actual observation separately from fictional-example reasoning and adult support."
    ]
  },
  {
    "week": 22,
    "title": "Compare sunlit and shaded samples",
    "objective": "Compare relative warmth using comparable conditions and distinguish a shaded patch from thermal evidence.",
    "standard": "K-PS3-1 (supported comparison practice; educator review pending)",
    "teach": "Revisit the warming evidence cards or repeat a safe adult-led soil-tray comparison. Keep soil, tray type, starting warmth and observation interval alike as far as practical; change whether the sample is shaded. An adult uses suitable measurement consistently and handles all samples. Describe the reported difference without reading numeric temperatures. In the fictional first trial the uncovered sample is warmer than the shaded one, but that does not mean the shaded sample did not warm at all. Real results may differ. A shadow establishes blocked light; it is not by itself evidence of reduced warming. No heat lamps, magnifying lenses, direct sun viewing or child touch-testing are used. If a safe actual comparison is unavailable, label work as fictional-example reasoning.",
    "activity": "Identify what was kept alike, what differed and what thermal evidence was recorded. Explain a limited comparison for that trial, or clearly say in the fictional example. Keep any actual trial records separate from the supplied cards.",
    "checks": [
      [
        "What helps make the two soil samples comparable?",
        [
          "Matching material, starting warmth and observation interval",
          "Different materials and different start times",
          "Guessing their warmth from color"
        ],
        0,
        "Keeping conditions alike helps focus the comparison on shade rather than several differences at once."
      ],
      [
        "The fictional shaded sample is less warm than the uncovered sample. Must it have stayed at its starting warmth?",
        [
          "Yes, all shade prevents any warming",
          "No, it could still have warmed",
          "Yes, the shadow proves it"
        ],
        1,
        "Less warm than another sample is a relative comparison. A shaded sample may still warm from its starting condition."
      ],
      [
        "What should happen if a real comparison shows no clear difference?",
        [
          "Replace it with the fictional result",
          "Hide the record",
          "Record the result and consider another safe comparison"
        ],
        2,
        "A real observation must be recorded honestly even when it does not match the example or prediction."
      ]
    ],
    "writing": [
      "Draw or describe the two sample conditions and list what is alike with adult help. Include the soil, tray type, starting comparison and shared interval without requiring clock arithmetic.",
      "Label the one intended difference: one sample receives direct sunlight and the other is shaded. Distinguish this setup description from the later thermal result.",
      "Write a relative result supported by the actual measurement or the fictional card. Use in this trial or in the fictional example so its scope is clear.",
      "Add a sentence explaining that less warm does not necessarily mean no warming. Use the separate before-and-after record if making a claim about change from the start.",
      "Share the record and identify one comparison condition that might need improvement. Keep unexpected observations and adult help visible instead of rewriting them as success."
    ],
    "inquiry": [
      "Open Compare sunlit and shaded samples and choose the actual or fictional-example route with a grown-up. Reconfirm that the supplied cards are not real measurements.",
      "Identify matching conditions and the shade difference. For any actual trial the adult handles suitable measurement, and children never test heat by touching a sample.",
      "Compare the adult-reported relative warmth or the fictional first-trial result. State which sample is warmer in that record without converting the task into a temperature quiz.",
      "Consider whether the shaded sample could also have warmed. Separate comparison with the other sample from comparison with its own starting condition.",
      "Use the checks, then explain a result and a limit without choices. Record real observations, model reasoning and adult prompts in separate statements."
    ]
  },
  {
    "week": 23,
    "title": "Design shade to reduce warming",
    "objective": "Plan and build an adult-supported shade model, then use thermal evidence to evaluate its purpose.",
    "standard": "K-PS3-2 (supported design and test practice; educator review pending)",
    "teach": "Use the earlier warmth comparison to name a problem: reduce warming of a small soil sample in sunlight. With a grown-up, draw and build a stable card canopy using safe classroom materials. A visible shaded patch helps check placement but cannot prove that the soil warmed less. For an actual test, an adult resets matching shaded and uncovered soil samples to similar starting warmth and uses suitable consistent measurement over the same interval. Children keep away from potentially hot samples and never look directly at the sun; no heat lamps or magnifying lenses are used. Compare actual before-and-after and between-sample evidence. Without safe equipment, build a room-light placement model and discuss the fictional warming evidence cards; label this as design/model reasoning, not an actual thermal test. A small model is not a shelter for people or animals.",
    "activity": "Present a labeled shade drawing, identify the intended thermal goal and choose actual safe adult-supported testing or explicitly fictional evidence discussion. Explain what the available evidence does and does not show about the design.",
    "checks": [
      [
        "What is the thermal goal of this shade design?",
        [
          "Reduce the sample\u2019s warming in sunlight",
          "Make the sample darker only",
          "Guarantee no warmth anywhere"
        ],
        0,
        "The goal concerns warming. Making a shadow checks placement but does not by itself demonstrate the thermal outcome."
      ],
      [
        "What does a visible shaded patch show by itself?",
        [
          "That no warming happened",
          "That some direct light is blocked",
          "That the model is safe shelter for a child"
        ],
        1,
        "A shaded patch is light evidence. Appropriate thermal comparison is still needed to assess reduced warming."
      ],
      [
        "What if safe measurement equipment is not available?",
        [
          "Invent actual readings",
          "Touch the soil to decide",
          "Use a labeled placement model and fictional evidence discussion"
        ],
        2,
        "A model and fictional example can support reasoning, but they must not be reported as an actual thermal investigation."
      ]
    ],
    "writing": [
      "Draw the proposed card canopy and label its supports and soil-sample position. Dictate the goal of reducing warming rather than only making a dark patch.",
      "Add a prediction about the thermal comparison and label it prediction. Explain what adult-supported observation would be needed to check it rather than assuming success.",
      "Record whether the model blocks light at the target and label that as light evidence. Keep the warmth result in a separate part of the page.",
      "Add actual adult-measured relative warmth if a safe test occurred. Otherwise describe what the fictional example suggests while retaining the fictional and not tested labels.",
      "Present the design, goal, evidence type and one limit. Record adult construction or scribing help, and do not describe a paper model as a full-sized safe shelter."
    ],
    "inquiry": [
      "Open Design shade to reduce warming and state the problem using earlier relative thermal evidence. Ask what a canopy should change and what would count as a useful observation.",
      "Draw and build a stable card shade with a grown-up using safe materials. Check its placement in ordinary light without hot bulbs, heat lamps or magnifying lenses.",
      "If an actual thermal test is safe, the adult resets comparable samples, records starting warmth and measures after the same interval. Children observe without touching hot-test surfaces.",
      "Compare the actual result or discuss the clearly fictional first-trial card. Keep prediction, light placement and thermal evidence separate, including when no real thermal test occurred.",
      "Use the checks and explain what the design can claim from its evidence. Record hands-on planning and explanation separately from the quiz, with adult support visible."
    ]
  },
  {
    "week": 24,
    "title": "Retest and explain a shade design",
    "objective": "Revise a shade model and use comparable thermal records to explain results and limits.",
    "standard": "K-PS3-2; K-PS3-1 (supported revision and comparison; educator review pending)",
    "teach": "Review the initial shade model and choose one change, such as card width or position, with a grown-up. Explain what the change is intended to improve. If safe actual testing is possible, reset comparable samples to similar starting warmth and keep the measurement method and interval alike; the adult alone handles suitable measurement and samples. Record all results, including no clear improvement. A wider shaded patch alone is not thermal proof. The fictional retest card again shows shaded soil less warm than uncovered soil, but those two fictional comparisons alone do not prove the revised shade is better than the first. Without comparable real records, describe the change as a planned improvement or fictional-model discussion. Never touch-test heat, look directly at the sun, use heat lamps or use a small model as a shelter.",
    "activity": "Share the original and revised designs, state the intended change, and identify the thermal records supporting any actual claim. Distinguish repeated less-warm-than-uncovered results from evidence that one shade design outperforms another.",
    "checks": [
      [
        "Which claim follows only from a wider visible shadow?",
        [
          "The area of blocked direct light changed",
          "The soil must be cooler",
          "The new design is proved best"
        ],
        0,
        "A wider shadow concerns blocked light. It does not by itself establish temperature or improvement over another design."
      ],
      [
        "Both fictional trials say shaded soil is less warm than uncovered soil. Do they alone prove the second shade is better?",
        [
          "Yes, because it came later",
          "No, a direct comparable thermal comparison is still needed",
          "Yes, because it is wider"
        ],
        1,
        "Those statements compare shade with no shade. They do not quantify or establish an improvement between shade designs."
      ],
      [
        "What belongs in the explanation if the actual revision did not show improvement?",
        [
          "A made-up success",
          "Only the hoped-for result",
          "The actual result, its limits and a possible next test"
        ],
        2,
        "Keep observations even when improvement is unclear. They can guide the next safe test without an unsupported success claim."
      ]
    ],
    "writing": [
      "Place drawings of the original and revised canopy side by side. Label the one intended change and whether it is a prediction, an actually tested change or a placement-only model.",
      "Add the conditions kept alike for an actual retest, or describe the fictional retest conditions while retaining that source label. Do not invent an observation time or temperature.",
      "Write or dictate the relative thermal result actually available. Distinguish less warm than uncovered soil from better than the first shade, which needs a suitable direct comparison.",
      "Revise an overclaim based only on a wider shadow into a statement about blocked light. Add the thermal evidence still needed before making a cooling or improvement claim.",
      "Present both designs, the evidence, a limitation and a next question. Preserve unsuccessful results and adult help; separate a fictional lesson example from a child\u2019s real investigation."
    ],
    "inquiry": [
      "Open Retest and explain a shade design and revisit the earlier plan. Choose one feasible change with a grown-up and state its intended effect before any trial.",
      "For an actual retest, the adult checks safe conditions, resets comparable samples and handles consistent thermal measurement. Otherwise use the clearly fictional retest card for discussion.",
      "Record the available before-and-after and shaded-versus-uncovered comparisons without replacing surprises. A changed shadow is recorded separately as light evidence.",
      "Compare what the first and revised records can establish. Two findings of shaded less warm than uncovered do not alone show that the revised shade is better than the first.",
      "Use the checks and explain a claim, supporting thermal evidence and a limit without choices. Record actual observations, fictional-model reasoning and untested next ideas separately."
    ]
  }
];
const lessons=[];
for(const row of rows){
 const lesson=root.WonderCurriculum?.lessons.find(l=>l.id===`k1-inquiry-0-${row.week}`);
 if(!lesson)continue;
 const questions=row.checks.map(([question,options,answer,explanation])=>({question,options,answer,explanation}));
 Object.assign(lesson,{title:row.title,objective:row.objective,teach:row.teach,activity:row.activity,questions,...questions[0],standard:row.standard,evidencePack:'warming',contentRevision:2,reviewStatus:'educator-review-needed'});
 lessons.push(lesson);
 if(root.WonderOpeningMonth){const unit=root.WonderOpeningMonth.units?.[0]?.[row.week-1];if(unit){unit.writing=row.writing.slice();unit.inquiry=row.inquiry.slice();if(!unit.materials.includes('Warming route:'))unit.materials+=' Warming route: supplied fictional warming evidence cards; optional adult-selected matching soil trays, stable card shade and suitable adult-handled thermometer only when already available and safe. No purchase or actual thermal test is required for the labeled model route.';}}
}
root.WonderWarmingRepair={lessons,weeks:rows.map(row=>row.week)};
})(globalThis);
