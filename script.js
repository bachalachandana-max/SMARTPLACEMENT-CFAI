// ═══════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════
const companies = [
  {name:"Google",    salary:9, culture:9, growth:9, roleFit:8, logo:"G", color:"#4285f4"},
  {name:"Microsoft", salary:8, culture:8, growth:9, roleFit:9, logo:"M", color:"#00a4ef"},
  {name:"Amazon",    salary:8, culture:6, growth:8, roleFit:7, logo:"A", color:"#ff9900"},
  {name:"Infosys",   salary:6, culture:7, growth:7, roleFit:8, logo:"I", color:"#007cc3"},
  {name:"TCS",       salary:6, culture:8, growth:6, roleFit:8, logo:"T", color:"#00adef"},
  {name:"Wipro",     salary:6, culture:7, growth:6, roleFit:7, logo:"W", color:"#341455"},
  {name:"Flipkart",  salary:8, culture:7, growth:8, roleFit:7, logo:"F", color:"#f7981d"},
  {name:"Zoho",      salary:7, culture:9, growth:7, roleFit:8, logo:"Z", color:"#0e6e35"},
  {name:"PayPal",    salary:8, culture:8, growth:7, roleFit:6, logo:"P", color:"#003087"},
  {name:"Adobe",     salary:8, culture:8, growth:8, roleFit:7, logo:"A", color:"#ff0000"},
  {name:"Oracle",    salary:8, culture:7, growth:7, roleFit:8, logo:"O", color:"#f80000"},
  {name:"Cisco",     salary:8, culture:8, growth:7, roleFit:7, logo:"C", color:"#0d274d"},
];

const skills = [
  {name:"DSA",         current:72, required:90, color:"#63b3ed"},
  {name:"System Design",current:45,required:80, color:"#b794f4"},
  {name:"SQL/DB",      current:68, required:75, color:"#68d391"},
  {name:"OS Concepts", current:55, required:70, color:"#f6ad55"},
  {name:"Networking",  current:40, required:65, color:"#fc8181"},
  {name:"Web Dev",     current:80, required:75, color:"#76e4f7"},
  {name:"Python/Java", current:75, required:85, color:"#f6e05e"},
  {name:"Problem Solving",current:70,required:90,color:"#b794f4"},
];

const roadmapData = [
  {week:"Week 1-2", title:"Foundations: DS & Algorithms", desc:"Arrays, LinkedList, Trees, Sorting — BFS/DFS problems", status:"done", skills:["Arrays","Trees","Sorting"]},
  {week:"Week 3-4", title:"Advanced DSA", desc:"DP, Graphs, Heaps — A* and Dijkstra implementations", status:"done", skills:["DP","Graphs","Heaps"]},
  {week:"Week 5",   title:"System Design Basics", desc:"CAP Theorem, Load Balancing, Caching strategies", status:"current", skills:["System Design"]},
  {week:"Week 6",   title:"Database & SQL Mastery", desc:"Normalization, Joins, Indexing, Query optimization", status:"upcoming", skills:["SQL","DB"]},
  {week:"Week 7",   title:"OS & Networking", desc:"Process scheduling, Virtual memory, TCP/IP, DNS", status:"upcoming", skills:["OS","Networks"]},
  {week:"Week 8-9", title:"Mock Interviews — DSA", desc:"100 LeetCode medium-hard problems with timed practice", status:"upcoming", skills:["Coding"]},
  {week:"Week 10",  title:"Aptitude & Reasoning", desc:"Quantitative, logical, verbal — company-specific prep", status:"upcoming", skills:["Aptitude"]},
  {week:"Week 11",  title:"HR Interview Prep", desc:"STAR method, behavioral questions, company research", status:"upcoming", skills:["Communication"]},
  {week:"Week 12",  title:"Final Mock Interviews", desc:"Full-loop mocks: Coding + System Design + HR", status:"upcoming", skills:["All"]},
];

const interviews = [
  {company:"Google",    day:"Mon", time:"10:00", type:"DSA Round",    typeColor:"#63b3ed", borderColor:"#63b3ed"},
  {company:"Microsoft", day:"Tue", time:"14:00", type:"System Design", typeColor:"#b794f4",borderColor:"#b794f4"},
  {company:"Amazon",    day:"Wed", time:"11:00", type:"HR Round",     typeColor:"#68d391", borderColor:"#68d391"},
  {company:"Infosys",   day:"Wed", time:"15:30", type:"Tech Screen",  typeColor:"#f6ad55", borderColor:"#f6ad55"},
  {company:"TCS",       day:"Thu", time:"09:00", type:"Aptitude",     typeColor:"#fc8181", borderColor:"#fc8181"},
  {company:"Flipkart",  day:"Fri", time:"13:00", type:"DSA Round",    typeColor:"#63b3ed", borderColor:"#63b3ed"},
];

// ═══════════════════════════════════════════════
// TAB NAVIGATION
// ═══════════════════════════════════════════════
function showTab(name) {
  document.querySelectorAll('.section[id^="tab-"]').forEach(s => s.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  document.querySelectorAll('nav button').forEach((b,i) => {
    const tabs = ['dashboard','resume','algorithms','roadmap','companies','schedule'];
    b.classList.toggle('active', tabs[i] === name);
  });
}

function activateTab(el, prefix) {
  el.parentElement.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const parentSection = el.closest('.section');
  parentSection.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  if(parentSection.id === 'tab-dashboard') {
    document.getElementById('dash-' + prefix).classList.add('active');
  } else if(parentSection.id === 'tab-algorithms') {
    document.getElementById('algo-' + prefix).classList.add('active');
  }
}

// ═══════════════════════════════════════════════
// CHARTS
// ═══════════════════════════════════════════════
function initCharts() {
  new Chart(document.getElementById('radarChart'), {
    type: 'radar',
    data: {
      labels: ['DSA','System Design','SQL','OS','Networking','Communication'],
      datasets: [{
        label: 'Your Skills', data: [72, 45, 68, 55, 40, 65],
        backgroundColor: 'rgba(99,179,237,0.15)', borderColor: '#63b3ed', pointBackgroundColor: '#63b3ed'
      },{
        label: 'Required', data: [90, 80, 75, 70, 65, 75],
        backgroundColor: 'rgba(183,148,244,0.1)', borderColor: '#b794f4', borderDash: [4,4], pointBackgroundColor: '#b794f4'
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min:0, max:100, grid: {color:'rgba(99,179,237,0.1)'},
          ticks:{color:'#64748b',backdropColor:'transparent',font:{size:10}},
          pointLabels:{color:'#94a3b8',font:{size:11}}
        }
      }
    }
  });

  new Chart(document.getElementById('progressChart'), {
    type: 'bar',
    data: {
      labels: ['W1','W2','W3','W4','W5','W6','W7','W8'],
      datasets: [{
        label:'Problems Solved', data:[25,38,42,55,60,71,80,92],
        backgroundColor: '#63b3ed', borderRadius:4
      },{
        label:'Mock Interviews', data:[0,0,2,3,4,5,6,8],
        backgroundColor:'rgba(183,148,244,0.6)', borderRadius:4
      }]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{
        x:{ticks:{color:'#64748b'},grid:{color:'rgba(255,255,255,0.04)'}},
        y:{ticks:{color:'#64748b'},grid:{color:'rgba(255,255,255,0.04)'}}
      }
    }
  });

  new Chart(document.getElementById('gapChart'), {
    type:'bar',
    data:{
      labels: skills.map(s=>s.name),
      datasets:[
        {label:'Current',data:skills.map(s=>s.current),backgroundColor:'rgba(99,179,237,0.5)',borderRadius:3},
        {label:'Required',data:skills.map(s=>s.required),backgroundColor:'rgba(252,129,129,0.4)',borderRadius:3}
      ]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{
        x:{ticks:{color:'#64748b',maxRotation:45},grid:{color:'rgba(255,255,255,0.04)'}},
        y:{ticks:{color:'#64748b'},grid:{color:'rgba(255,255,255,0.04)'},max:100}
      }
    }
  });
}

let utilityChartInst = null;
function initUtilityChart() {
  const weights = getWeights();
  const scores = companies.map(c => utilityScore(c,weights));
  const sorted = [...companies.map((c,i)=>({...c,score:scores[i]}))].sort((a,b)=>b.score-a.score);
  if(utilityChartInst) utilityChartInst.destroy();
  utilityChartInst = new Chart(document.getElementById('utilityChart'), {
    type:'bar',
    data:{
      labels: sorted.map(c=>c.name),
      datasets:[{
        label:'Utility Score',
        data: sorted.map(c=>c.score),
        backgroundColor: sorted.map((c,i)=> i===0?'rgba(246,173,85,0.7)':'rgba(99,179,237,0.4)'),
        borderRadius:4
      }]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{
        x:{ticks:{color:'#64748b'},grid:{color:'rgba(255,255,255,0.04)'}},
        y:{ticks:{color:'#64748b'},grid:{color:'rgba(255,255,255,0.04)'},min:4,max:10}
      }
    }
  });
  document.getElementById('best-company').textContent = sorted[0].name;
  document.getElementById('best-utility').textContent = sorted[0].score.toFixed(2);
}

function getWeights() {
  const ws=+document.getElementById('ws').value;
  const wc=+document.getElementById('wc').value;
  const wg=+document.getElementById('wg').value;
  const wr=+document.getElementById('wr').value;
  const total=ws+wc+wg+wr||1;
  return {salary:ws/total,culture:wc/total,growth:wg/total,role:wr/total};
}

function utilityScore(c,w) {
  return +(c.salary*w.salary + c.culture*w.culture + c.growth*w.growth + c.roleFit*w.role).toFixed(3);
}

function updateUtility() {
  const w=getWeights();
  document.getElementById('w-salary').textContent = Math.round(w.salary*100)+'%';
  document.getElementById('w-culture').textContent = Math.round(w.culture*100)+'%';
  document.getElementById('w-growth').textContent = Math.round(w.growth*100)+'%';
  document.getElementById('w-role').textContent = Math.round(w.role*100)+'%';
  initUtilityChart();
}

function updateBayes() {
  const cgpa  = +document.getElementById('cgpa-slider').value;
  const dsa   = +document.getElementById('dsa-slider').value;
  const proj  = +document.getElementById('proj-slider').value;
  const intern= +document.getElementById('intern-slider').value;
  const comm  = +document.getElementById('comm-slider').value;
  document.getElementById('cgpa-val').textContent   = cgpa.toFixed(1);
  document.getElementById('dsa-val').textContent    = dsa;
  document.getElementById('proj-val').textContent   = proj;
  document.getElementById('intern-val').textContent = intern;
  document.getElementById('comm-val').textContent   = comm;

  const p_cgpa   = ((cgpa - 5) / 5) * 0.25;
  const p_dsa    = (dsa / 10) * 0.30;
  const p_proj   = Math.min(proj / 3, 1) * 0.20;
  const p_intern = Math.min(intern / 2, 1) * 0.15;
  const p_comm   = (comm / 10) * 0.10;
  let prob = p_cgpa + p_dsa + p_proj + p_intern + p_comm;
  prob = Math.min(Math.max(prob, 0.05), 0.97);
  const pct = Math.round(prob * 100);

  document.getElementById('bayes-result').textContent = pct + '%';
  document.getElementById('bayes-result').style.color =
    pct>=70?'#68d391':pct>=50?'#f6ad55':'#fc8181';
  document.getElementById('bayes-verdict').textContent =
    pct>=80?'Excellent! Dream companies in reach':
    pct>=65?'High Probability — You\'re ready!':
    pct>=50?'Moderate — Focus on weak areas':
    'Needs Improvement — Build more skills';

  document.getElementById('placement-pct').textContent = pct + '%';
  document.getElementById('skill-score').textContent = Math.round((dsa*3+comm+proj*8+intern*12)/5);
}

function drawStateGraph() {
  const svg = document.getElementById('stateGraph');
  const nodes = [
    {id:0,x:60, y:180,label:"Initial\nState",color:"#63b3ed",r:32},
    {id:1,x:190,y:80, label:"Learn\nDSA",   color:"#b794f4",r:28},
    {id:2,x:190,y:180,label:"Learn\nWebDev",color:"#68d391",r:28},
    {id:3,x:190,y:280,label:"Build\nProject",color:"#f6ad55",r:28},
    {id:4,x:340,y:80, label:"DSA\nMaster",  color:"#b794f4",r:28},
    {id:5,x:340,y:180,label:"Full\nStack",  color:"#68d391",r:28},
    {id:6,x:340,y:280,label:"Portfolio\n3+",color:"#f6ad55",r:28},
    {id:7,x:480,y:130,label:"Mock\nInterviews",color:"#f6ad55",r:28},
    {id:8,x:480,y:240,label:"System\nDesign",color:"#fc8181",r:28},
    {id:9,x:620,y:185,label:"🎯 PLACED",   color:"#68d391",r:35},
  ];
  const edges = [
    [0,1,6],[0,2,4],[0,3,3],
    [1,4,5],[2,5,6],[3,6,4],
    [4,7,4],[5,7,3],[6,8,5],
    [7,9,2],[8,9,2],[4,8,4],[5,8,3]
  ];
  let html = `<defs>
    <marker id="sg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(99,179,237,0.5)" stroke-width="1.5"/>
    </marker></defs>`;

  edges.forEach(([a,b,w])=>{
    const na=nodes[a],nb=nodes[b];
    const dx=nb.x-na.x,dy=nb.y-na.y;
    const dist=Math.sqrt(dx*dx+dy*dy);
    const x1=na.x+dx/dist*na.r, y1=na.y+dy/dist*na.r;
    const x2=nb.x-dx/dist*nb.r, y2=nb.y-dy/dist*nb.r;
    const mx=(x1+x2)/2,my=(y1+y2)/2;
    html+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(99,179,237,0.25)" stroke-width="1.5" marker-end="url(#sg-arrow)"/>
    <text x="${mx}" y="${my-5}" fill="#64748b" font-size="9" text-anchor="middle" font-family="JetBrains Mono,monospace">${w}wk</text>`;
  });

  nodes.forEach(n=>{
    const lines=n.label.split('\n');
    html+=`<g class="node-circle" onclick="sgClick(${n.id})">
      <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${n.color}22" stroke="${n.color}" stroke-width="1.5"/>
      ${lines.map((l,i)=>`<text class="node-label" x="${n.x}" y="${n.y+(i-((lines.length-1)/2))*13}" text-anchor="middle" font-size="${n.id===9?11:10}" fill="${n.color}">${l}</text>`).join('')}
    </g>`;
  });
  svg.innerHTML=html;
}

function sgClick(id){
  const names=['Initial State','Learn DSA','Learn WebDev','Build Projects','DSA Master','Full Stack Dev','Portfolio Built','Mock Interviews','System Design','PLACED!'];
  const tooltip=document.getElementById('tooltip');
  tooltip.style.display='block';
  tooltip.innerHTML=`<strong>${names[id]}</strong><br><small>Node ${id} in state space</small>`;
  setTimeout(()=>tooltip.style.display='none',2000);
}

function drawBayesNet() {
  const svg = document.getElementById('bayesNet');
  const nodes = [
    {x:250,y:40, label:"Prior: P(Placed)=0.60",color:"#63b3ed",w:200,h:36},
    {x:80, y:140,label:"CGPA",      color:"#b794f4",w:100,h:36},
    {x:200,y:140,label:"DSA Skills",color:"#68d391",w:110,h:36},
    {x:330,y:140,label:"Projects",  color:"#f6ad55",w:100,h:36},
    {x:420,y:140,label:"Internship",color:"#fc8181",w:100,h:36},
    {x:250,y:240,label:"P(Placed | Evidence)",color:"#f6e05e",w:200,h:40},
  ];
  const edges=[[0,1],[0,2],[0,3],[0,4],[1,5],[2,5],[3,5],[4,5]];
  let html=`<defs><marker id="bn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
    <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(99,179,237,0.4)" stroke-width="1.5"/></marker></defs>`;
  edges.forEach(([a,b])=>{
    const na=nodes[a],nb=nodes[b];
    const ax=na.x+na.w/2,ay=na.y+na.h;
    const bx=nb.x+nb.w/2,by=nb.y;
    html+=`<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="rgba(99,179,237,0.3)" stroke-width="1.5" marker-end="url(#bn-arr)"/>`;
  });
  nodes.forEach(n=>{
    html+=`<g class="bn-node">
      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8" fill="${n.color}22" stroke="${n.color}" stroke-width="1.5"/>
      <text x="${n.x+n.w/2}" y="${n.y+n.h/2}" text-anchor="middle" dominant-baseline="central" fill="${n.color}" font-size="11" font-family="Space Grotesk,sans-serif">${n.label}</text>
    </g>`;
  });
  svg.innerHTML=html;
}

// ═══════════════════════════════════════════════
// A* GRID  — all << fixed to <
// ═══════════════════════════════════════════════
const GRID_SIZE = 12;
let grid = [];

function initAstar() {
  grid = Array.from({length:GRID_SIZE},()=>Array(GRID_SIZE).fill(0));
  grid[0][0] = 2;
  grid[GRID_SIZE-1][GRID_SIZE-1] = 3;
  renderAstarGrid();
}

function renderAstarGrid() {
  const wrap = document.getElementById('astar-grid-wrap');
  wrap.innerHTML = `<div id="astar-grid" style="display:grid;grid-template-columns:repeat(${GRID_SIZE},1fr);gap:2px;max-width:400px"></div>`;
  const g = document.getElementById('astar-grid');
  for(let r=0; r<GRID_SIZE; r++){
    for(let c=0; c<GRID_SIZE; c++){
      const cell=document.createElement('div');
      const v=grid[r][c];
      cell.className='cell ' + ['cell-empty','cell-wall','cell-start','cell-goal','cell-open','cell-closed','cell-path'][v];
      cell.textContent=v===2?'S':v===3?'G':v===4?'○':v===5?'●':v===6?'★':'';
      cell.onclick=()=>toggleWall(r,c);
      g.appendChild(cell);
    }
  }
}

function toggleWall(r,c){
  if(grid[r][c]===2||grid[r][c]===3) return;
  grid[r][c] = grid[r][c]===1?0:1;
  renderAstarGrid();
}

function resetAstar(){
  initAstar();
  document.getElementById('astar-steps').textContent='—';
  document.getElementById('astar-path-len').textContent='—';
}

function randomizeWalls(){
  for(let r=0; r<GRID_SIZE; r++)
    for(let c=0; c<GRID_SIZE; c++)
      if(grid[r][c]!==2 && grid[r][c]!==3)
        grid[r][c] = Math.random()<0.25 ? 1 : 0;
  renderAstarGrid();
}

function runAstar(){
  // Clear previous visualization
  for(let r=0; r<GRID_SIZE; r++)
    for(let c=0; c<GRID_SIZE; c++)
      if(grid[r][c]>=4) grid[r][c]=0;
  renderAstarGrid();

  const h=(r,c)=>Math.abs(r-(GRID_SIZE-1))+Math.abs(c-(GRID_SIZE-1));
  const key=(r,c)=>r*GRID_SIZE+c;
  const open=[{r:0,c:0,g:0,f:h(0,0),path:[{r:0,c:0}]}];
  const gScore={[key(0,0)]:0};
  const closed=new Set();
  let steps=0;
  const frames=[];

  while(open.length){
    open.sort((a,b)=>a.f-b.f);
    const cur=open.shift();
    steps++;
    if(cur.r===GRID_SIZE-1 && cur.c===GRID_SIZE-1){
      frames.push({type:'path',path:cur.path});
      break;
    }
    closed.add(key(cur.r,cur.c));
    if(grid[cur.r][cur.c]!==2 && grid[cur.r][cur.c]!==3)
      frames.push({type:'close',r:cur.r,c:cur.c});

    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
      const nr=cur.r+dr, nc=cur.c+dc;
      if(nr<0 || nr>=GRID_SIZE || nc<0 || nc>=GRID_SIZE) continue;
      if(grid[nr][nc]===1 || closed.has(key(nr,nc))) continue;
      const g2=cur.g+1;
      if(g2<(gScore[key(nr,nc)]??Infinity)){
        gScore[key(nr,nc)]=g2;
        frames.push({type:'open',r:nr,c:nc});
        open.push({r:nr,c:nc,g:g2,f:g2+h(nr,nc),path:[...cur.path,{r:nr,c:nc}]});
      }
    }
  }

  document.getElementById('astar-steps').textContent=steps;
  let i=0;
  function step(){
    if(i>=frames.length) return;
    const f=frames[i++];
    if(f.type==='open' && grid[f.r][f.c]===0){ grid[f.r][f.c]=4; }
    else if(f.type==='close' && grid[f.r][f.c]===4){ grid[f.r][f.c]=5; }
    else if(f.type==='path'){
      f.path.forEach(p=>{if(grid[p.r][p.c]!==2&&grid[p.r][p.c]!==3) grid[p.r][p.c]=6;});
      document.getElementById('astar-path-len').textContent=f.path.length;
    }
    renderAstarGrid();
    if(i<frames.length) setTimeout(step, i%3===0?40:10);
  }
  step();
}

function drawAstarSkillGraph() {
  const svg = document.getElementById('astarSkillGraph');
  const nodes=[
    {id:0,x:50, y:160,label:"Start",color:"#68d391"},
    {id:1,x:150,y:60, label:"Arrays",color:"#63b3ed"},
    {id:2,x:150,y:160,label:"Math",  color:"#63b3ed"},
    {id:3,x:150,y:260,label:"Python",color:"#63b3ed"},
    {id:4,x:270,y:60, label:"DP",    color:"#b794f4"},
    {id:5,x:270,y:160,label:"Graphs",color:"#b794f4"},
    {id:6,x:270,y:260,label:"SQL",   color:"#b794f4"},
    {id:7,x:390,y:110,label:"System\nDesign",color:"#f6ad55"},
    {id:8,x:390,y:220,label:"Projects",color:"#f6ad55"},
    {id:9,x:440,y:160,label:"🎯",   color:"#68d391"},
  ];
  const pathEdges=new Set(['0-1','1-4','4-7','7-9']);
  const allEdges=[[0,1,2],[0,2,1],[0,3,1],[1,4,3],[2,5,2],[3,6,2],[4,7,4],[5,7,3],[6,8,3],[7,9,2],[8,9,2],[5,8,2]];
  let html=`<defs><marker id="as-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
    <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(99,179,237,0.5)" stroke-width="1.5"/></marker></defs>`;
  allEdges.forEach(([a,b,w])=>{
    const na=nodes[a],nb=nodes[b];
    const onPath=pathEdges.has(`${a}-${b}`);
    const col=onPath?'#f6ad55':'rgba(99,179,237,0.2)';
    const sw=onPath?2.5:1;
    html+=`<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" stroke="${col}" stroke-width="${sw}" marker-end="url(#as-arr)"/>
    <text x="${(na.x+nb.x)/2}" y="${(na.y+nb.y)/2-4}" fill="#64748b" font-size="9" text-anchor="middle" font-family="JetBrains Mono,monospace">g=${w}</text>`;
  });
  nodes.forEach(n=>{
    const lines=n.label.split('\n');
    const r=n.id===9?22:20;
    html+=`<circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${n.color}22" stroke="${n.color}" stroke-width="1.5"/>
    ${lines.map((l,i)=>`<text x="${n.x}" y="${n.y+(i-(lines.length-1)/2)*12}" text-anchor="middle" dominant-baseline="central" fill="${n.color}" font-size="10" font-family="Space Grotesk,sans-serif">${l}</text>`).join('')}`;
  });
  html+=`<text x="240" y="20" fill="#f6ad55" font-size="10" font-family="JetBrains Mono,monospace">f(n)=g(n)+h(n) — Orange = optimal A* path</text>`;
  svg.innerHTML=html;
}

// ═══════════════════════════════════════════════
// BFS / DFS TREE
// ═══════════════════════════════════════════════
const treeNodes=[
  {id:0,x:250,y:40, label:"Placement\nPrep",color:"#63b3ed"},
  {id:1,x:120,y:120,label:"DSA",     color:"#b794f4",parent:0},
  {id:2,x:250,y:120,label:"Web Dev", color:"#68d391", parent:0},
  {id:3,x:380,y:120,label:"SysDesign",color:"#f6ad55",parent:0},
  {id:4,x:50, y:210,label:"Arrays",  color:"#b794f4",parent:1},
  {id:5,x:120,y:210,label:"Trees",   color:"#b794f4",parent:1},
  {id:6,x:200,y:210,label:"DP",      color:"#b794f4",parent:1},
  {id:7,x:290,y:210,label:"React",   color:"#68d391", parent:2},
  {id:8,x:380,y:210,label:"NodeJS",  color:"#68d391", parent:2},
  {id:9,x:450,y:210,label:"CAP Thm", color:"#f6ad55",parent:3},
];

function drawTree(highlighted={}){
  const svg=document.getElementById('bfsDfsTree');
  let html=`<defs><marker id="tr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
    <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(99,179,237,0.3)" stroke-width="1.5"/></marker></defs>`;
  treeNodes.filter(n=>n.parent!==undefined).forEach(n=>{
    const p=treeNodes[n.parent];
    html+=`<line x1="${p.x}" y1="${p.y+20}" x2="${n.x}" y2="${n.y-20}" stroke="rgba(99,179,237,0.2)" stroke-width="1" marker-end="url(#tr-arr)"/>`;
  });
  treeNodes.forEach(n=>{
    const hl=highlighted[n.id];
    const col=hl||n.color;
    const lines=n.label.split('\n');
    html+=`<g>
      <rect x="${n.x-36}" y="${n.y-18}" width="72" height="36" rx="6" fill="${col}22" stroke="${col}" stroke-width="${hl?2:1}"/>
      ${lines.map((l,i)=>`<text x="${n.x}" y="${n.y+(i-(lines.length-1)/2)*11}" text-anchor="middle" dominant-baseline="central" fill="${col}" font-size="10" font-family="Space Grotesk,sans-serif">${l}</text>`).join('')}
    </g>`;
  });
  svg.innerHTML=html;
}

function resetTree(){
  drawTree({});
  document.getElementById('traversal-order').textContent='';
}

async function animateTraversal(order, colors){
  const hl={};
  document.getElementById('traversal-order').textContent='';
  for(let i=0;i<order.length;i++){
    hl[order[i]]=colors[i%colors.length];
    drawTree({...hl});
    document.getElementById('traversal-order').textContent += (i?'→':'')+treeNodes[order[i]].label.replace('\n',' ');
    await new Promise(r=>setTimeout(r,400));
  }
}

function runBFS(){
  const q=[0],visited=new Set(),order=[];
  while(q.length){
    const n=q.shift(); if(visited.has(n)) continue;
    visited.add(n); order.push(n);
    treeNodes.filter(x=>x.parent===n).forEach(x=>q.push(x.id));
  }
  animateTraversal(order,['#63b3ed','#63b3ed','#63b3ed','#63b3ed','#63b3ed']);
}

function runDFS(){
  const s=[0],visited=new Set(),order=[];
  while(s.length){
    const n=s.pop(); if(visited.has(n)) continue;
    visited.add(n); order.push(n);
    treeNodes.filter(x=>x.parent===n).reverse().forEach(x=>s.push(x.id));
  }
  animateTraversal(order,['#b794f4','#b794f4','#b794f4','#b794f4','#b794f4']);
}

// ═══════════════════════════════════════════════
// CSP
// ═══════════════════════════════════════════════
const cspCompanies = ['Google','Microsoft','Amazon','Infosys','TCS'];
const cspSlots = ['Mon 9AM','Mon 2PM','Tue 10AM','Tue 3PM','Wed 11AM','Thu 9AM','Thu 2PM','Fri 10AM'];
let cspAssignment = {};
let cspBacktracks = 0;

function initCSP(){
  cspAssignment={};
  cspBacktracks=0;
  renderCSP();
  drawCSPTree({});
}

function renderCSP(){
  const board=document.getElementById('csp-board');
  board.innerHTML='';
  cspCompanies.forEach(company=>{
    const div=document.createElement('div');
    div.innerHTML=`<div style="font-size:13px;font-weight:600;color:var(--text2);margin-bottom:6px">${company}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${cspSlots.map(slot=>{
      const assigned=cspAssignment[company]===slot;
      return `<div class="csp-slot ${assigned?'assigned':''}"
        style="font-size:10px;width:auto;height:auto;padding:4px 8px;${assigned?'border-color:var(--accent)':''}"
        onclick="manualAssign('${company}','${slot}')">${slot}</div>`;
    }).join('')}</div>`;
    board.appendChild(div);
  });
  document.getElementById('csp-backtracks').textContent=cspBacktracks;
}

function checkConflict(company,slot){
  return Object.entries(cspAssignment).some(([c,s])=>s===slot&&c!==company);
}

function manualAssign(company,slot){
  if(cspAssignment[company]===slot) delete cspAssignment[company];
  else if(!checkConflict(company,slot)) cspAssignment[company]=slot;
  renderCSP();
}

function resetCSP(){
  initCSP();
  document.getElementById('csp-status').textContent='Press Solve to start backtracking...';
}

async function runCSP(){
  cspAssignment={};
  cspBacktracks=0;
  document.getElementById('csp-status').textContent='Running backtracking with MRV+LCV...';
  const result=await solveCSP([...cspCompanies],[]);
  document.getElementById('csp-status').textContent=result?'✅ Solution found!':'❌ No solution';
}

async function solveCSP(unassigned,assigned){
  if(unassigned.length===0){renderCSP();return true;}
  const company=unassigned.reduce((a,b)=>{
    const ra=cspSlots.filter(s=>!checkConflict(a,s)).length;
    const rb=cspSlots.filter(s=>!checkConflict(b,s)).length;
    return ra<=rb?a:b;
  });
  const domain=cspSlots.filter(s=>!checkConflict(company,s));
  for(const slot of domain){
    cspAssignment[company]=slot;
    renderCSP();
    await new Promise(r=>setTimeout(r,200));
    const rest=unassigned.filter(c=>c!==company);
    const ok=await solveCSP(rest,[...assigned,{company,slot}]);
    if(ok) return true;
    delete cspAssignment[company];
    cspBacktracks++;
    renderCSP();
    await new Promise(r=>setTimeout(r,100));
  }
  return false;
}

function drawCSPTree(highlights){
  const svg=document.getElementById('cspTree');
  const nodes=[
    {x:240,y:30,label:"Root",color:"#63b3ed"},
    {x:100,y:100,label:"G:Mon9",color:"#68d391"},
    {x:240,y:100,label:"G:Mon2",color:"#68d391"},
    {x:380,y:100,label:"G:Tue10",color:"#68d391"},
    {x:50, y:180,label:"M:Tue10",color:"#b794f4"},
    {x:140,y:180,label:"M:Tue3",color:"#b794f4"},
    {x:200,y:180,label:"M:Mon9",color:"#fc8181"},
    {x:300,y:180,label:"M:Tue3",color:"#b794f4"},
    {x:380,y:180,label:"M:Tue10",color:"#fc8181"},
    {x:50, y:260,label:"A:Wed",  color:"#f6ad55"},
    {x:140,y:260,label:"A:Wed",  color:"#f6ad55"},
    {x:300,y:260,label:"A:Thu",  color:"#f6ad55"},
    {x:240,y:340,label:"✅ Solution",color:"#68d391"},
  ];
  const edges=[[0,1],[0,2],[0,3],[1,4],[1,5],[2,6],[2,7],[3,8],[4,9],[5,10],[7,11],[11,12]];
  const xEdges=[[2,6],[3,8]];
  let html=`<defs><marker id="ct-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
    <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(99,179,237,0.3)" stroke-width="1.5"/></marker></defs>`;
  edges.forEach(([a,b])=>{
    const na=nodes[a],nb=nodes[b];
    const onX=xEdges.some(([x,y])=>x===a&&y===b);
    html+=`<line x1="${na.x}" y1="${na.y+15}" x2="${nb.x}" y2="${nb.y-15}" stroke="${onX?'rgba(252,129,129,0.4)':'rgba(99,179,237,0.2)'}" stroke-width="${onX?1.5:1}" stroke-dasharray="${onX?'4,3':''}" marker-end="url(#ct-arr)"/>`;
    if(onX) html+=`<text x="${(na.x+nb.x)/2}" y="${(na.y+nb.y)/2}" fill="#fc8181" font-size="9" text-anchor="middle">✗ conflict</text>`;
  });
  nodes.forEach(n=>{
    html+=`<rect x="${n.x-36}" y="${n.y-12}" width="72" height="24" rx="5" fill="${n.color}22" stroke="${n.color}" stroke-width="1"/>
    <text x="${n.x}" y="${n.y}" text-anchor="middle" dominant-baseline="central" fill="${n.color}" font-size="9" font-family="Space Grotesk,sans-serif">${n.label}</text>`;
  });
  html+=`<text x="20" y="350" fill="#64748b" font-size="9" font-family="JetBrains Mono,monospace">G=Google, M=Microsoft, A=Amazon | MRV+LCV heuristics</text>`;
  svg.innerHTML=html;
}

// ═══════════════════════════════════════════════
// ROADMAP
// ═══════════════════════════════════════════════
function renderRoadmap(){
  const tl=document.getElementById('roadmap-timeline');
  tl.innerHTML=roadmapData.map(r=>`
    <div class="tl-item ${r.status}">
      <div class="tl-dot"></div>
      <div class="tl-week">${r.week}</div>
      <div class="tl-title">${r.title}</div>
      <div class="tl-desc">${r.desc}</div>
      <div style="display:flex;gap:4px;margin-top:6px;flex-wrap:wrap">
        ${r.skills.map(s=>`<span class="badge badge-blue" style="font-size:10px">${s}</span>`).join('')}
      </div>
    </div>`).join('');

  const prog=document.getElementById('roadmap-progress');
  const metrics=[
    {label:'Overall Progress',pct:25,color:'#63b3ed'},
    {label:'DSA Topics',pct:60,color:'#b794f4'},
    {label:'Web Dev',pct:80,color:'#68d391'},
    {label:'System Design',pct:15,color:'#f6ad55'},
  ];
  prog.innerHTML=metrics.map(m=>`
    <div class="progress-wrap">
      <div class="progress-label"><span style="font-size:13px;color:var(--text2)">${m.label}</span><span style="font-size:13px;color:${m.color}">${m.pct}%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${m.pct}%;background:${m.color}"></div></div>
    </div>`).join('');
}

function drawRoadmapGraph(){
  const svg=document.getElementById('roadmapGraph');
  const nodes=[
    {id:0,x:60, y:200,label:"You\nNow",  color:"#63b3ed",r:28},
    {id:1,x:150,y:100,label:"DSA",       color:"#b794f4",r:22},
    {id:2,x:150,y:200,label:"Web\nDev",  color:"#68d391", r:22},
    {id:3,x:150,y:300,label:"SQL",       color:"#f6ad55",r:22},
    {id:4,x:270,y:100,label:"Graphs\nDP",color:"#b794f4",r:22},
    {id:5,x:270,y:200,label:"Sys\nDesign",color:"#fc8181",r:22},
    {id:6,x:270,y:300,label:"Projects",  color:"#f6ad55",r:22},
    {id:7,x:380,y:150,label:"Mock\nTests",color:"#f6e05e",r:22},
    {id:8,x:380,y:270,label:"HR\nPrep",  color:"#76e4f7",r:22},
    {id:9,x:460,y:200,label:"🎯\nPlaced",color:"#68d391",r:30},
  ];
  const path=[0,1,4,7,9];
  const pathSet=new Set();
  path.forEach((n,i)=>{if(i<path.length-1) pathSet.add(`${n}-${path[i+1]}`)});
  const edges=[[0,1],[0,2],[0,3],[1,4],[2,5],[3,6],[4,7],[5,7],[6,8],[7,9],[8,9],[4,5],[5,6]];
  let html=`<defs><marker id="rm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
    <path d="M2 1L8 5L2 9" fill="none" stroke="rgba(99,179,237,0.5)" stroke-width="1.5"/></marker></defs>`;
  edges.forEach(([a,b])=>{
    const na=nodes[a],nb=nodes[b];
    const onPath=pathSet.has(`${a}-${b}`);
    const dx=nb.x-na.x,dy=nb.y-na.y,d=Math.sqrt(dx*dx+dy*dy);
    html+=`<line x1="${na.x+dx/d*na.r}" y1="${na.y+dy/d*na.r}" x2="${nb.x-dx/d*nb.r}" y2="${nb.y-dy/d*nb.r}"
      stroke="${onPath?'#f6ad55':'rgba(99,179,237,0.2)'}" stroke-width="${onPath?3:1.5}"
      marker-end="url(#rm-arr)"/>`;
  });
  nodes.forEach(n=>{
    const onPath=path.includes(n.id);
    const lines=n.label.split('\n');
    html+=`<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${n.color}${onPath?'44':'1a'}" stroke="${n.color}" stroke-width="${onPath?2:1.5}"/>
    ${lines.map((l,i)=>`<text x="${n.x}" y="${n.y+(i-(lines.length-1)/2)*12}" text-anchor="middle" dominant-baseline="central" fill="${n.color}" font-size="${n.r>25?11:10}" font-family="Space Grotesk,sans-serif">${l}</text>`).join('')}`;
  });
  html+=`<text x="240" y="390" fill="#f6ad55" font-size="10" text-anchor="middle" font-family="JetBrains Mono,monospace">─── A* Optimal Path (min weeks)</text>`;
  svg.innerHTML=html;
}

// ═══════════════════════════════════════════════
// COMPANIES
// ═══════════════════════════════════════════════
function renderCompanies(){
  const w=getWeights();
  const scored=companies.map(c=>{
    const u=utilityScore(c,w);
    const p=0.4+((c.salary+c.culture+c.growth+c.roleFit)/40)*0.55;
    const hybrid=0.6*p+0.4*(u/10);
    return {...c,utility:u,prob:Math.round(p*100),hybrid:Math.round(hybrid*100)};
  }).sort((a,b)=>b.hybrid-a.hybrid);

  document.getElementById('company-grid').innerHTML=scored.map((c,i)=>`
    <div class="company-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <div style="width:40px;height:40px;border-radius:10px;background:${c.color}22;border:1px solid ${c.color}44;
          display:flex;align-items:center;justify-content:center;font-weight:700;color:${c.color};font-size:16px">${c.logo}</div>
        <span class="match-badge ${c.hybrid>=75?'high':c.hybrid>=60?'med':'low'}">${c.hybrid>=75?'High Match':c.hybrid>=60?'Good Match':'Low Match'}</span>
      </div>
      <div class="company-name">${c.name}</div>
      <div style="font-size:12px;color:var(--text2);margin-bottom:8px">#${i+1} ranked</div>
      <div class="progress-wrap">
        <div class="progress-label" style="font-size:11px"><span style="color:var(--text3)">Placement Prob.</span><span style="color:var(--accent2)">${c.prob}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${c.prob}%;background:var(--accent2)"></div></div>
      </div>
      <div class="progress-wrap">
        <div class="progress-label" style="font-size:11px"><span style="color:var(--text3)">Utility Score</span><span style="color:var(--accent3)">${c.utility.toFixed(1)}/10</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${c.utility*10}%;background:var(--accent3)"></div></div>
      </div>
      <div style="margin-top:8px;display:flex;gap:4px;flex-wrap:wrap">
        ${[['💰',c.salary],['🏢',c.culture],['📈',c.growth],['🎯',c.roleFit]].map(([e,v])=>`<span style="font-size:11px;color:var(--text3)">${e}${v}/10</span>`).join('')}
      </div>
    </div>`).join('');
}

// ═══════════════════════════════════════════════
// SKILLS
// ═══════════════════════════════════════════════
function renderSkills(){
  document.getElementById('skill-bars').innerHTML=skills.map(s=>`
    <div class="skill-bar">
      <div class="skill-name">${s.name}</div>
      <div class="skill-track">
        <div class="skill-fill" style="width:${s.current}%;background:${s.color}"></div>
      </div>
      <div class="skill-pct">${s.current}%</div>
    </div>`).join('');
  const gaps=skills.filter(s=>s.current<s.required);
  document.getElementById('skill-gaps').innerHTML=gaps.map(s=>`
    <span class="badge badge-red">${s.name} (${s.required-s.current}% gap)</span>`).join('');
}

// ═══════════════════════════════════════════════
// SCHEDULE
// ═══════════════════════════════════════════════
function renderSchedule(){
  document.getElementById('interview-list').innerHTML=interviews.map(iv=>`
    <div class="interview-slot" style="border-color:${iv.borderColor}">
      <div style="width:32px;height:32px;border-radius:8px;background:${iv.borderColor}22;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:${iv.borderColor}">
        ${iv.company[0]}
      </div>
      <div class="slot-time">${iv.day} ${iv.time}</div>
      <div class="slot-name">${iv.company}</div>
      <span class="slot-tag" style="background:${iv.typeColor}22;color:${iv.typeColor}">${iv.type}</span>
    </div>`).join('');

  const cal=document.getElementById('calendar-grid');
  const days=['Mon','Tue','Wed','Thu','Fri'];
  const hours=['9AM','11AM','1PM','3PM'];
  let html=`<div style="font-size:11px;color:var(--text3)"></div>`;
  days.forEach(d=>html+=`<div style="text-align:center;font-size:12px;font-weight:600;color:var(--text2);padding:4px">${d}</div>`);
  hours.forEach(h=>{
    html+=`<div style="font-size:11px;color:var(--text3);display:flex;align-items:center">${h}</div>`;
    days.forEach(d=>{
      const iv=interviews.find(i=>i.day===d&&i.time.startsWith(h.replace('AM','').replace('PM','')));
      if(iv) html+=`<div style="padding:4px;border-radius:6px;background:${iv.borderColor}22;border:1px solid ${iv.borderColor}44;font-size:10px;color:${iv.borderColor};text-align:center">${iv.company}<br>${iv.type}</div>`;
      else html+=`<div style="padding:4px;border-radius:6px;background:var(--bg3);border:1px solid var(--border);min-height:36px"></div>`;
    });
  });
  cal.innerHTML=html;
}

// ═══════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════
window.addEventListener('load',()=>{
  initCharts();
  drawStateGraph();
  drawBayesNet();
  initAstar();
  drawAstarSkillGraph();
  drawTree({});
  initCSP();
  renderRoadmap();
  drawRoadmapGraph();
  renderCompanies();
  renderSkills();
  renderSchedule();
  initUtilityChart();
  updateBayes();
});

document.addEventListener('mousemove',e=>{
  const t=document.getElementById('tooltip');
  if(t.style.display!=='none'){
    t.style.left=(e.clientX+12)+'px';
    t.style.top=(e.clientY+12)+'px';
  }
});