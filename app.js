const skills = [
  {
    id: 'digestive-system',
    title: 'Human digestive system',
    intro: 'Identify organs and explain the role of the stomach.',
    questions: [
      {
        type: 'match', marks: 4,
        prompt: 'The diagram shows a simplified digestive system. Match each letter to the correct organ.',
        visual: 'digestive',
        pairs: { A: 'mouth', B: 'oesophagus', C: 'stomach', D: 'small intestine' },
        choices: ['anus','large intestine','mouth','oesophagus','small intestine','stomach'],
        explanation: 'A is the mouth, B is the oesophagus, C is the stomach, and D is the small intestine.'
      },
      {
        type: 'text', marks: 1,
        prompt: 'Describe the function of the stomach in the human digestive system.',
        answers: ['breaks down food', 'digests food', 'mixes food with acid', 'churns food'],
        sample: 'The stomach churns food and mixes it with acid/enzymes to help break it down.'
      }
    ]
  },
  {
    id: 'solutions',
    title: 'Dissolving and separating mixtures',
    intro: 'Review solutes, solvents, solutions, and how to recover dry salt.',
    questions: [
      { type: 'mc', marks: 1, prompt: 'Which piece of equipment is used to measure 5.0 g of salt?', choices: ['Measuring cylinder','Balance or scales','Thermometer','Stopwatch'], answer: 'Balance or scales', explanation: 'Mass is measured using a balance or scales.' },
      { type: 'mc', marks: 1, prompt: 'Which piece of equipment accurately measures 100 cm³ of water?', choices: ['Measuring cylinder','Magnet','Spring balance','Filter funnel'], answer: 'Measuring cylinder', explanation: 'A measuring cylinder is used to measure liquid volume.' },
      { type: 'mc', marks: 1, prompt: 'Salt dissolves in water. The salt is the solute. What is the water called?', choices: ['Solvent','Residue','Sediment','Vapour'], answer: 'Solvent', explanation: 'The solvent is the liquid that dissolves the solute.' },
      { type: 'mc', marks: 1, prompt: 'What is the name for a mixture of a solid dissolved in water?', choices: ['Solution','Suspension','Emulsion','Compound'], answer: 'Solution', explanation: 'A solution is formed when a solute dissolves in a solvent.' },
      { type: 'text', marks: 1, prompt: 'Dissolving salt in water is reversible. How can you separate the mixture to get dry salt?', answers: ['evaporate the water', 'evaporation', 'heat to evaporate water', 'leave water to evaporate'], sample: 'Evaporate the water so the dry salt crystals are left behind.' }
    ]
  },
  {
    id: 'forces',
    title: 'Forces on a ship',
    intro: 'Identify common forces using direction arrows.',
    questions: [
      {
        type: 'match', marks: 4,
        prompt: 'A ship is moving to the right. Force H is the applied force from the engine. Identify forces E, F, G, and J.',
        visual: 'forces',
        pairs: { E: 'air resistance', F: 'water resistance', G: 'gravity', J: 'upthrust' },
        choices: ['air resistance','friction','gravity','normal force','upthrust','water resistance'],
        explanation: 'Air and water resistance act against motion, gravity acts downward, and upthrust acts upward in water.'
      }
    ]
  },
  {
    id: 'water-properties',
    title: 'Properties of water',
    intro: 'Use evidence to decide whether a liquid is pure water.',
    questions: [
      { type: 'mc', marks: 1, prompt: 'Carlos says a blue liquid with a melting point of 10°C is pure water. Is he correct?', choices: ['Yes','No'], answer: 'No', explanation: 'Pure water is colourless and melts/freezes at 0°C, not 10°C.' },
      { type: 'textarea', marks: 2, prompt: 'Write two reasons for your answer.', answers: ['colourless','not blue','melting point is 0','freezing point is 0','melting point should be 0'], sample: 'Reason 1: pure water is colourless, not blue. Reason 2: pure water has a melting/freezing point of 0°C, not 10°C.' }
    ]
  },
  {
    id: 'evaporation',
    title: 'Evaporation investigation',
    intro: 'Identify variables, calculate changes in mass, and interpret results.',
    questions: [
      { type: 'text', marks: 1, prompt: 'Mia always uses 25 g of water. Name one other variable that must not be changed in the experiment.', answers: ['same beaker','same time','24 hours','surface area','same place','same room','same container'], sample: 'Examples: the same beaker/container, the same time period, or the same surface area.' },
      { type: 'mc', marks: 1, prompt: 'What is the dependent variable in Mia’s investigation?', choices: ['Temperature of water','Mass of water left after 24 hours','Type of beaker','Starting mass of water'], answer: 'Mass of water left after 24 hours', explanation: 'The dependent variable is what Mia measures after changing the temperature.' },
      { type: 'table', marks: 1, prompt: 'Complete the decrease in mass of water for 30°C, 35°C, and 40°C.', rows: [['30°C','25 g','21 g','4'], ['35°C','25 g','19 g','6'], ['40°C','25 g','13 g','12']], explanation: 'Decrease = starting mass − mass after 24 hours, so 4 g, 6 g, and 12 g.' },
      { type: 'text', marks: 1, prompt: 'Explain why the mass of water decreases in each experiment.', answers: ['evaporates','evaporation','water changes to gas','turns into water vapour'], sample: 'Some water evaporates and changes into water vapour, so less liquid water remains.' },
      { type: 'mc', marks: 1, prompt: 'Mia predicted that hotter water evaporates faster. Do the results support her prediction?', choices: ['Yes','No'], answer: 'Yes', explanation: 'As temperature increases, the mass lost increases from 2 g at 20°C to 12 g at 40°C.' }
    ]
  },
  {
    id: 'magnets',
    title: 'Magnets and results',
    intro: 'Recognize magnetic materials and think about reliable evidence.',
    questions: [
      { type: 'text', marks: 1, prompt: 'Paper clips are made from a magnetic material. Name one magnetic material.', answers: ['iron','steel','nickel','cobalt'], sample: 'Iron, steel, nickel, and cobalt are magnetic materials.' },
      { type: 'mc', marks: 2, prompt: 'Aiko records: K = 5 paper clips, L = 9, M = 9, N = 7. Which bar chart pattern is correct?', choices: ['K 5, L 9, M 9, N 7','K 9, L 5, M 7, N 9','K 7, L 9, M 5, N 9','K 5, L 7, M 9, N 9'], answer: 'K 5, L 9, M 9, N 7', explanation: 'The bars should match the table values exactly.' },
      { type: 'textarea', marks: 2, prompt: 'Explain why Aiko cannot decide which magnet is strongest and suggest a change to improve the experiment.', answers: ['L and M both 9','repeat','same result','tie','do more trials','average'], sample: 'L and M both picked up 9 paper clips, so they are tied. She should repeat the experiment several times and calculate an average.' }
    ]
  },
  {
    id: 'seasons-orbit',
    title: 'Seasons and Earth’s orbit',
    intro: 'Connect Earth’s tilt and orbit to seasons.',
    questions: [
      { type: 'textarea', marks: 2, prompt: 'Explain why it is winter in the northern hemisphere when it is summer in the southern hemisphere.', answers: ['tilted away','tilted towards','less direct light','more direct light'], sample: 'The northern hemisphere is tilted away from the Sun and receives less direct light, while the southern hemisphere is tilted towards the Sun and receives more direct light.' },
      { type: 'mc', marks: 1, prompt: 'The direction of Earth’s orbit around the Sun is usually described as:', choices: ['anticlockwise','clockwise','straight line','up and down'], answer: 'anticlockwise', explanation: 'Viewed from above the North Pole, Earth orbits anticlockwise.' },
      { type: 'text', marks: 1, prompt: 'How many days does Earth take to orbit the Sun?', answers: ['365','365 days','about 365','365.25'], sample: 'About 365 days.' },
      { type: 'mc', marks: 1, prompt: 'What is the shape of Earth’s orbit around the Sun?', choices: ['Ellipse / oval','Perfect square','Triangle','Zigzag'], answer: 'Ellipse / oval', explanation: 'Earth follows an elliptical, or oval-shaped, orbit.' }
    ]
  },
  {
    id: 'plants-gases',
    title: 'Plant life cycles and gases',
    intro: 'Practice seed germination, pollination, and gases at room temperature.',
    questions: [
      { type: 'text', marks: 1, prompt: 'Describe what happens during seed germination.', answers: ['seed starts to grow','root grows','shoot grows','seedling grows'], sample: 'The seed starts to grow; a root and shoot begin to develop.' },
      { type: 'textarea', marks: 2, prompt: 'Write two requirements for seed germination.', answers: ['water','oxygen','warmth','suitable temperature'], sample: 'Seeds need water and a suitable temperature/warmth. Oxygen is also commonly needed.' },
      { type: 'mc', marks: 1, prompt: 'In a flowering plant life cycle, what process happens after pollination and before seed dispersal?', choices: ['Fertilisation','Evaporation','Condensation','Magnetisation'], answer: 'Fertilisation', explanation: 'After pollination, fertilisation leads to seed formation before dispersal.' },
      { type: 'match', marks: 2, prompt: 'Complete the pollination sentence: pollen moves from the ____ of one flower to the ____ of another flower.', pairs: { 'from': 'anther', 'to': 'stigma' }, choices: ['anther','stigma','root','leaf'], explanation: 'Pollination is the transfer of pollen from an anther to a stigma.' },
      { type: 'textarea', marks: 3, prompt: 'Write the names of three substances that are gases at room temperature.', answers: ['oxygen','carbon dioxide','nitrogen','hydrogen','helium','air'], sample: 'Examples include oxygen, carbon dioxide, nitrogen, hydrogen, helium, and air.' }
    ]
  }
];

const state = JSON.parse(localStorage.getItem('skillbridgeState') || '{}');
let currentSkill = skills[0].id;

function saveState(){ localStorage.setItem('skillbridgeState', JSON.stringify(state)); }
function questionKey(skillId, index){ return `${skillId}:${index}`; }
function isCorrect(skillId, index){ return state[questionKey(skillId,index)] === true; }
function totalQuestions(){ return skills.reduce((sum, s) => sum + s.questions.length, 0); }
function correctQuestions(){ return Object.values(state).filter(Boolean).length; }

function renderSkills(){
  const list = document.getElementById('skillList');
  list.innerHTML = '';
  skills.forEach(skill => {
    const done = skill.questions.filter((_, i) => isCorrect(skill.id, i)).length;
    const btn = document.createElement('button');
    btn.className = `skill-btn ${skill.id === currentSkill ? 'active' : ''}`;
    btn.innerHTML = `<b>${skill.title}</b><small>${done}/${skill.questions.length} complete</small>`;
    btn.onclick = () => { currentSkill = skill.id; render(); };
    list.appendChild(btn);
  });
}

function updateScore(){
  const score = Math.round((correctQuestions() / totalQuestions()) * 100);
  document.getElementById('smartScore').textContent = score;
}

function visual(kind){
  if(kind === 'digestive') return `
  <svg viewBox="0 0 620 260" role="img" aria-label="Simplified digestive system diagram">
    <text x="110" y="58" font-size="22" font-weight="700">A</text><circle cx="160" cy="52" r="24" fill="none" stroke="#365cff" stroke-width="4"/>
    <text x="225" y="95" font-size="22" font-weight="700">B</text><path d="M170 76 C190 115 190 150 210 190" fill="none" stroke="#365cff" stroke-width="12" stroke-linecap="round"/>
    <text x="300" y="152" font-size="22" font-weight="700">C</text><ellipse cx="270" cy="170" rx="50" ry="34" fill="none" stroke="#19a7ce" stroke-width="5"/>
    <text x="390" y="195" font-size="22" font-weight="700">D</text><path d="M330 170 C390 130 465 155 460 205 C455 250 350 245 345 205 C342 180 380 180 410 200" fill="none" stroke="#19a7ce" stroke-width="9" stroke-linecap="round"/>
  </svg>`;
  if(kind === 'forces') return `
  <svg viewBox="0 0 680 280" role="img" aria-label="Ship forces diagram">
    <path d="M185 138 L470 138 L425 205 L235 205 Z" fill="#dbeafe" stroke="#172033" stroke-width="3"/>
    <rect x="260" y="92" width="125" height="47" fill="#eef2ff" stroke="#172033" stroke-width="3"/>
    <text x="275" y="122" font-size="22" font-weight="700">SHIP</text>
    <line x1="340" y1="170" x2="500" y2="170" stroke="#365cff" stroke-width="5" marker-end="url(#arrow)"/><text x="512" y="177" font-size="22" font-weight="700">H</text>
    <line x1="230" y1="125" x2="110" y2="125" stroke="#b42318" stroke-width="5" marker-end="url(#arrow)"/><text x="86" y="132" font-size="22" font-weight="700">E</text>
    <line x1="238" y1="200" x2="125" y2="230" stroke="#b42318" stroke-width="5" marker-end="url(#arrow)"/><text x="96" y="242" font-size="22" font-weight="700">F</text>
    <line x1="338" y1="214" x2="338" y2="260" stroke="#172033" stroke-width="5" marker-end="url(#arrow)"/><text x="350" y="256" font-size="22" font-weight="700">G</text>
    <line x1="385" y1="134" x2="385" y2="65" stroke="#0f7b48" stroke-width="5" marker-end="url(#arrow)"/><text x="398" y="72" font-size="22" font-weight="700">J</text>
    <text x="480" y="105" font-size="15">direction of travel</text>
    <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="currentColor"/></marker></defs>
  </svg>`;
  return '';
}

function normalize(v){ return String(v || '').toLowerCase().trim().replace(/[.,;:]/g,'').replace(/\s+/g,' '); }
function textMatches(value, answers){
  const v = normalize(value);
  return answers.some(ans => v.includes(normalize(ans)));
}

function buildQuestion(skill, q, index){
  const tpl = document.getElementById('questionTemplate');
  const card = tpl.content.cloneNode(true);
  card.querySelector('.pill').textContent = `Question ${index + 1}`;
  card.querySelector('.marks').textContent = `${q.marks} mark${q.marks === 1 ? '' : 's'}`;
  card.querySelector('.prompt').textContent = q.prompt;
  card.querySelector('.visual').innerHTML = visual(q.visual);
  const zone = card.querySelector('.answer-zone');
  const feedback = card.querySelector('.feedback');
  const key = questionKey(skill.id, index);

  function setFeedback(kind, msg){ feedback.className = `feedback ${kind}`; feedback.textContent = msg; }
  function mark(ok){ state[key] = ok; saveState(); renderSkills(); updateScore(); updateHero(skill); }

  if(q.type === 'mc'){
    q.choices.forEach(choice => {
      const id = `${key}:${choice}`.replace(/\W/g,'');
      zone.insertAdjacentHTML('beforeend', `<label class="option" for="${id}"><input id="${id}" type="radio" name="${key}" value="${choice}"><span>${choice}</span></label>`);
    });
  }
  if(q.type === 'text') zone.innerHTML = `<input class="text-answer" placeholder="Type your answer…" />`;
  if(q.type === 'textarea') zone.innerHTML = `<textarea placeholder="Type your answer…"></textarea>`;
  if(q.type === 'match'){
    zone.className += ' match-grid';
    Object.keys(q.pairs).forEach(label => {
      const opts = ['<option value="">Choose…</option>', ...q.choices.map(c => `<option value="${c}">${c}</option>`)].join('');
      zone.insertAdjacentHTML('beforeend', `<div class="match-row"><b>${label}</b><select data-label="${label}">${opts}</select></div>`);
    });
  }
  if(q.type === 'table'){
    zone.innerHTML = `<div class="table-input"><table><thead><tr><th>Temperature</th><th>Start mass</th><th>Mass after 24 h</th><th>Decrease</th></tr></thead><tbody>${q.rows.map((r,i) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><input data-row="${i}" placeholder="g"></td></tr>`).join('')}</tbody></table></div>`;
  }

  card.querySelector('.check').onclick = () => {
    let ok = false;
    if(q.type === 'mc'){
      const checked = zone.querySelector('input:checked');
      ok = checked && checked.value === q.answer;
    } else if(q.type === 'text') {
      ok = textMatches(zone.querySelector('input').value, q.answers);
    } else if(q.type === 'textarea') {
      const v = normalize(zone.querySelector('textarea').value);
      const hits = q.answers.filter(ans => v.includes(normalize(ans))).length;
      ok = hits >= Math.min(q.marks, 2);
    } else if(q.type === 'match') {
      ok = [...zone.querySelectorAll('select')].every(sel => sel.value === q.pairs[sel.dataset.label]);
    } else if(q.type === 'table') {
      ok = [...zone.querySelectorAll('input')].every(inp => normalize(inp.value).replace('g','') === q.rows[Number(inp.dataset.row)][3]);
    }
    if(ok){ mark(true); setFeedback('good', 'Correct! Great work.'); }
    else { mark(false); setFeedback('bad', 'Not quite. Try again, or use “Show answer” for help.'); }
  };

  card.querySelector('.show').onclick = () => {
    mark(false);
    setFeedback('info', q.sample || q.explanation || `Answer: ${q.answer}`);
  };

  if(state[key] === true) setFeedback('good', 'Already completed correctly.');
  return card;
}

function updateHero(skill){
  const done = skill.questions.filter((_, i) => isCorrect(skill.id, i)).length;
  const pct = Math.round((done / skill.questions.length) * 100);
  document.getElementById('skillTitle').textContent = skill.title;
  document.getElementById('skillIntro').textContent = skill.intro;
  document.getElementById('skillPercent').textContent = `${pct}%`;
  document.querySelector('.ring').style.background = `conic-gradient(var(--accent) ${pct * 3.6}deg, #edf1f8 0deg)`;
}

function render(){
  const skill = skills.find(s => s.id === currentSkill);
  renderSkills(); updateScore(); updateHero(skill);
  const area = document.getElementById('questionArea');
  area.innerHTML = '';
  skill.questions.forEach((q, i) => area.appendChild(buildQuestion(skill, q, i)));
}

document.getElementById('resetBtn').onclick = () => {
  if(confirm('Reset all saved progress?')){
    Object.keys(state).forEach(k => delete state[k]);
    saveState(); render();
  }
};

render();
