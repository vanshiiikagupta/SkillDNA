'use strict';

const skills = {
  Python: [/\bpython\b|\bpytest\b/i, 'Build a command-line CSV validator with a test suite.'],
  'Machine Learning': [/machine learning|scikit-learn|sklearn|random forest|tensorflow|pytorch/i, 'Train two baseline models and compare their validation metrics.'],
  'Computer Vision': [/computer vision|opencv|face mesh|image classification/i, 'Build an image classifier and inspect its misclassifications.'],
  'Network Security': [/intrusion detection|wireshark|cicids|network security/i, 'Build a dashboard that summarizes labeled network traffic from a public dataset.'],
  'Model Tracking': [/mlflow|experiment tracking|model registry/i, 'Log three model runs and compare their metrics in MLflow.'],
  Docker: [/\bdocker\b|dockerfile|docker-compose/i, 'Containerize a small prediction API and document its startup command.'],
  React: [/\breact\b|\.jsx\b|\.tsx\b/i, 'Build a React interface for exploring a local dataset.'],
  'Cloud Deployment': [/\baws\b|\bazure\b|google cloud|cloud deployment/i, 'Prepare a static analytics dashboard for cloud hosting and write a deployment guide.'],
  SQL: [/\bsql\b|postgresql|mysql|sqlite/i, 'Create a sample database and write joins, aggregations, and window queries.'],
  'API Development': [/fastapi|rest api|express\.js|flask|openapi/i, 'Create a validation endpoint and document its input and error responses.'],
  'Automated Testing': [/\bpytest\b|\bjest\b|unit tests?|integration tests?/i, 'Write tests for a parser, including empty and malformed input.'],
  'CI/CD': [/ci\/cd|github actions|\.github\/workflows|continuous integration/i, 'Add a GitHub Actions workflow that runs your tests on pushes.'],
  JavaScript: [/javascript|\bnode\.js\b|\btypescript\b/i, 'Build a website with search and local data persistence.'],
  'Data Visualization': [/data visualization|matplotlib|plotly|\btableau\b|power bi/i, 'Create two charts and explain the insights each reveals.'],
  'Data Analysis': [/data analysis|\bpandas\b|\bnumpy\b|exploratory data analysis/i, 'Clean a public CSV and summarize three findings in a notebook.']
};

const roles = {
  'ML Engineer': ['Python','Machine Learning','Model Tracking','Docker','API Development','Cloud Deployment','Automated Testing','CI/CD'],
  'Frontend Developer': ['JavaScript','React','API Development','Automated Testing','CI/CD','Cloud Deployment'],
  'Data Analyst': ['SQL','Python','Data Visualization','Data Analysis'],
  'Security Analyst': ['Network Security','Python','SQL','Data Analysis','Data Visualization']
};

const demo = [
  {id:'demo-1', title:'Network Intrusion Detection', type:'Project', text:'Trained a Random Forest classifier using Python and scikit-learn on CICIDS2017. Used Wireshark to inspect traffic and measured precision, recall and false positive rate.'},
  {id:'demo-2', title:'Delivery Time Prediction', type:'Coursework', text:'Used Python, pandas and scikit-learn to train a delivery time model. Compared experiments and registered a champion model in MLflow.'},
  {id:'demo-3', title:'Computer Vision Demo', type:'Project', text:'Built a React interface and a FastAPI service for OpenCV image processing. Wrote a Dockerfile and used pytest to test request validation.'}
];

const $ = id => document.getElementById(id);
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const storeKey = 'skilldna.workspace.v1';
let evidence = demo;
let role = 'ML Engineer';
try {
  const saved = JSON.parse(localStorage.getItem(storeKey));
  if (Array.isArray(saved?.evidence)) evidence = saved.evidence;
  if (Object.hasOwn(roles, saved?.role)) role = saved.role;
} catch {}
let selected = 'Python';
let group = '0';
let noticeTimer;

function notify(message) {
  $('notice').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => $('notice').textContent = '', 4800);
}

function save() {
  try { localStorage.setItem(storeKey, JSON.stringify({evidence, role})); }
  catch { notify('Browser storage is unavailable or full. Changes are available for this session.'); }
}

function matches(text, skill) {
  return text.split(/\n+|(?<=[.!?])\s+/).find(line => skills[skill][0].test(line));
}

function sources(skill) {
  return evidence.flatMap(item => {
    const line = matches(item.text, skill);
    if (!line) return [];
    const start = Math.max(0, line.search(skills[skill][0]) - 65);
    const snippet = (start > 0 ? '…' : '') + line.slice(start, start + 200) + (line.length > start + 200 ? '…' : '');
    return [{...item, snippet}];
  });
}

function status(skill) {
  const count = sources(skill).length;
  return count >= 2 ? 'Demonstrated' : count ? 'Developing' : 'Opportunity';
}

function roleSelect() {
  return '<select id="role-select" aria-label="Target role">' + Object.keys(roles).map(name =>
    '<option' + (name === role ? ' selected' : '') + '>' + name + '</option>'
  ).join('') + '</select>';
}

function detail(skill) {
  const items = sources(skill);
  return '<div class="detail-top"><span class="badge">' + status(skill) + '</span><h2>' + skill +
    '</h2><p class="muted">' + items.length + ' matching ' + (items.length === 1 ? 'source' : 'sources') + '</p></div>' +
    items.map(item => '<div class="source"><h3>' + escape(item.title) + '</h3><p class="muted">' +
      escape(item.snippet) + '</p></div>').join('') +
    (items.length < 2 ? '<div class="source"><h3>Practice project</h3><p class="muted">' + skills[skill][1] + '</p></div>' : '');
}

function mapPage() {
  const tracked = Object.keys(skills).filter(skill => sources(skill).length);
  const ordered = [...new Set([...roles[role], ...tracked])];
  const groups = Array.from({length: Math.ceil(ordered.length / 6)}, (_, index) => ordered.slice(index * 6, index * 6 + 6));
  if (!groups[group]) group = '0';
  const visible = groups[group];
  if (!visible.includes(selected)) selected = visible[0];
  const roleMatches = roles[role].filter(skill => tracked.includes(skill)).length;
  return '<section class="hero"><p class="eyebrow">PERSONAL SKILL ATLAS</p><h1>Discover what you actually know.</h1><p>Turn your projects, reports and coursework into a map of the skills you can show.</p></section>' +
    '<div class="stats">' + [['⌘',tracked.length,'Skills detected'],['▤',evidence.length,'Evidence sources'],['◎',roleMatches + '/' + roles[role].length,'Target role skills found']].map(([icon,value,label]) =>
      '<div class="stat"><span class="stat-icon" aria-hidden="true">' + icon + '</span><div><strong>' + value + '</strong><small>' + label + '</small></div></div>'
    ).join('') + '</div>' +
    '<div class="map-grid"><section class="panel"><div class="panel-head"><div><h2>Skill network</h2><p class="muted">Select a skill to see its evidence.</p></div><select id="group-select" aria-label="Skill group">' +
    groups.map((_,index) => '<option value="' + index + '"' + (String(index) === group ? ' selected' : '') + '>Group ' + (index + 1) + ' of ' + groups.length + '</option>').join('') +
    '</select></div><div class="graph" id="graph"><div class="hub" style="left:50%;top:50%"><span>✳</span>SkillDNA</div>' +
    visible.map((skill,index) => {
      const angle = index * Math.PI / 3 - Math.PI / 2;
      const x = 50 + 35 * Math.cos(angle);
      const y = 50 + 37 * Math.sin(angle);
      const state = status(skill);
      const variant = state === 'Opportunity' ? 'gap' : state.toLowerCase();
      return '<span class="graph-line ' + variant + '" data-x="' + x + '" data-y="' + y + '"></span>' +
        '<button class="node ' + variant + '" style="left:' + x + '%;top:' + y + '%" data-skill="' + skill + '" aria-pressed="' + (selected === skill) + '">' + skill + '</button>';
    }).join('') + '</div><div class="legend"><span>Demonstrated</span><span class="dev">Developing</span><span class="gap">Opportunity</span></div></section>' +
    '<aside class="panel" aria-label="Selected skill"><p class="eyebrow">SKILL DETAILS</p><div id="skill-details">' + detail(selected) + '</div></aside></div>';
}

function evidencePage() {
  return '<section class="hero"><p class="eyebrow">YOUR SOURCES</p><h1>Evidence library</h1><p>Review the projects, reports and coursework that support your skill map.</p></section>' +
    '<div class="subhead"><h2>' + evidence.length + ' sources</h2>' +
    (evidence.some(item => item.id.startsWith('demo-')) ? '<button class="secondary" data-action="clear-demo">Remove sample evidence</button>' : '') + '</div>' +
    '<div class="cards">' + (evidence.length ? evidence.map(item => {
      const found = Object.keys(skills).filter(skill => matches(item.text, skill));
      return '<article class="panel"><p class="eyebrow">' + escape(item.type) + (item.id.startsWith('demo-') ? ' · SAMPLE' : '') +
        '</p><h2>' + escape(item.title) + '</h2><p class="muted">' + escape(item.text.slice(0, 120)) + (item.text.length > 120 ? '…' : '') +
        '</p><div class="skill-choices">' + (found.map(skill => '<span class="badge">' + skill + '</span>').join('') || '<span class="muted">No supported skill terms found.</span>') +
        '</div><div class="card-actions"><button class="secondary" data-remove="' + escape(item.id) + '">Remove source</button></div></article>';
    }).join('') : '<p class="muted">Add evidence to start building your map.</p>') + '</div>';
}

function rolesPage() {
  const required = roles[role];
  const demonstrated = required.filter(skill => status(skill) === 'Demonstrated').length;
  return '<section class="hero"><p class="eyebrow">CAREER EXPLORER</p><h1>Career paths</h1><p>Compare your evidence with the skills in a target role and find projects to build your experience.</p></section>' +
    '<div class="subhead"><h2>Target role</h2>' + roleSelect() + '</div><section class="panel"><h2>' + demonstrated + ' of ' + required.length +
    ' skills demonstrated</h2><progress max="' + required.length + '" value="' + demonstrated + '" aria-label="Skills demonstrated"></progress><p class="muted">Two matching sources count as demonstrated. One counts as developing.</p>' +
    required.map(skill => '<article class="gap-card"><h3>' + skill + ' <span class="badge">' + status(skill) + '</span></h3><p class="muted">' +
      (status(skill) === 'Demonstrated' ? sources(skill).length + ' matching sources' : skills[skill][1]) + '</p></article>').join('') + '</section>';
}

function connectLines() {
  const graph = $('graph');
  if (!graph) return;
  const x0 = graph.clientWidth / 2;
  const y0 = graph.clientHeight / 2;
  graph.querySelectorAll('.graph-line').forEach(line => {
    const dx = x0 * (Number(line.dataset.x) / 50 - 1);
    const dy = y0 * (Number(line.dataset.y) / 50 - 1);
    Object.assign(line.style, {left:x0 + 'px', top:y0 + 'px', width:Math.hypot(dx,dy) + 'px', transform:'rotate(' + Math.atan2(dy,dx) + 'rad)'});
  });
}

function render() {
  const pages = {map:['Skill map',mapPage],evidence:['Evidence library',evidencePage],roles:['Career paths',rolesPage]};
  const requested = location.hash.slice(1);
  const page = Object.hasOwn(pages,requested) ? requested : 'map';
  $('breadcrumb').textContent = pages[page][0];
  document.querySelectorAll('nav a').forEach(link => {
    if (link.dataset.page === page) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  $('view').innerHTML = pages[page][1]();
  connectLines();
}

$('view').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.skill) {
    selected = button.dataset.skill;
    $('skill-details').innerHTML = detail(selected);
    $('graph').querySelectorAll('.node').forEach(node => node.setAttribute('aria-pressed',String(node === button)));
  } else if (button.dataset.remove || button.dataset.action === 'clear-demo') {
    evidence = evidence.filter(item => button.dataset.remove ? item.id !== button.dataset.remove : !item.id.startsWith('demo-'));
    save();
    render();
  }
});

$('view').addEventListener('change', event => {
  if (event.target.id === 'role-select') {
    role = event.target.value;
    group = '0';
    save();
  } else if (event.target.id === 'group-select') group = event.target.value;
  else return;
  render();
  $(event.target.id)?.focus();
});

const dialog = $('import-dialog');
$('open-import').onclick = () => dialog.showModal();
$('close-import').onclick = () => dialog.close();
$('source-type').onchange = () => {
  const github = $('source-type').value === 'GitHub';
  $('repo-label').hidden = !github;
  $('text-inputs').hidden = github;
  $('form-message').textContent = '';
};

async function githubSource(input) {
  const match = input.trim().match(/^https:\/\/github\.com\/([a-z\d-]+)\/([\w.-]+)\/?$/i);
  if (!match) throw new Error('Enter a public repository URL such as https://github.com/owner/project.');
  const [,owner,rawRepo] = match;
  const repo = rawRepo.replace(/\.git$/i,'');
  if (!repo || repo === '.' || repo === '..') throw new Error('Enter a valid repository name.');
  const endpoint = 'https://api.github.com/repos/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo);
  const request = path => fetch(endpoint + path, {signal:AbortSignal.timeout(12000)});
  const response = await request('');
  if (response.status === 404) throw new Error('GitHub could not find that public repository.');
  if (response.status === 403 || response.status === 429) throw new Error('GitHub rate limit reached. Paste the README as a project source.');
  if (!response.ok) throw new Error('GitHub request failed. Try again or paste the README.');
  const info = await response.json();
  const extra = await Promise.allSettled(['/readme','/languages'].map(async path => {
    const result = await request(path);
    return result.ok ? result.json() : {};
  }));
  const readme = extra[0].value;
  const readmeText = readme?.encoding === 'base64' ?
    new TextDecoder().decode(Uint8Array.from(atob(readme.content), char => char.charCodeAt(0))) : '';
  const languages = Object.keys(extra[1].value || {});
  return {title:info.full_name, text:[info.description, info.language, languages.join(', '), (info.topics || []).join(', '),readmeText].filter(Boolean).join('\n') || info.full_name};
}

$('import-form').addEventListener('submit', async event => {
  event.preventDefault();
  const type = $('source-type').value;
  const button = $('analyze');
  $('form-message').textContent = '';
  button.disabled = true;
  $('close-import').disabled = true;
  try {
    let source;
    if (type === 'GitHub') {
      $('form-message').textContent = 'Reading public repository evidence…';
      source = await githubSource($('repo').value);
      if (evidence.some(item => item.type === type && item.title.toLowerCase() === source.title.toLowerCase())) {
        throw new Error('This repository is already in your evidence library.');
      }
    } else {
      const file = $('source-file').files[0];
      if (file && (!/\.(txt|md|csv|json|py|js|ts|ya?ml)$/i.test(file.name) || file.size > 1048576)) {
        throw new Error('Select a supported text file up to 1 MB. For PDF or Word reports, paste an excerpt.');
      }
      source = {title:$('source-title').value.trim() || file?.name, text:[$('source-text').value, file ? await file.text() : ''].join('\n').trim()};
      if (!source.title || !source.text) throw new Error('Enter a title and provide source text or a file.');
      if (evidence.some(item => item.type === type && item.text === source.text.slice(0, 120000))) {
        throw new Error('This text is already in your evidence library.');
      }
    }
    const text = source.text.slice(0, 120000);
    const found = Object.keys(skills).filter(skill => matches(text,skill));
    evidence = [{id:Date.now().toString(36), title:source.title.slice(0, 150), text, type}, ...evidence];
    save();
    dialog.close();
    $('import-form').reset();
    $('source-type').onchange();
    if (found.length) {
      selected = found[0];
      const order = [...new Set([...roles[role], ...Object.keys(skills).filter(skill => sources(skill).length)])];
      group = String(Math.floor(order.indexOf(selected) / 6));
      location.hash = 'map';
    } else location.hash = 'evidence';
    render();
    if (found.length) notify('Evidence added. ' + found.length + ' ' + (found.length === 1 ? 'skill' : 'skills') + ' matched.');
    else notify('Evidence added. No supported skill terms found.');
  } catch (error) {
    $('form-message').textContent = error instanceof TypeError || error.name === 'TimeoutError'
      ? 'The source could not be read. Check your connection or paste the README.' : error.message;
  } finally {
    button.disabled = false;
    $('close-import').disabled = false;
  }
});

dialog.addEventListener('cancel', event => {
  if ($('analyze').disabled) event.preventDefault();
});
window.addEventListener('hashchange', render);
window.addEventListener('resize', connectLines);
render();
