'use strict';
(()=>{
  const P=window.REVIEW_DATA;
  if(!P)return;

  const studies=[P.benchmarks.real,P.benchmarks.rmbench,P.benchmarks.libero];
  const tableRefs=['Figure 4c','Table 2','Table 1'];
  const palette={model:'#6a48a0',teal:'#2f8d6e',orange:'#da7a34',blue:'#4b87ab',coral:'#be4265',muted:'#948ca6'};
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const percent=value=>typeof value==='number'?`${Number.isInteger(value)?value:value.toFixed(1)}%`:esc(value);
  const methodColor=name=>{
    if(name==='WARM')return palette.model;
    if(name==='MemoryWAM'||name==='WLA-0')return palette.teal;
    if(name==='Fast-WAM'||name==='pi0.5'||name.includes('π'))return palette.orange;
    if(name==='DIM-WAM'||name==='EventVLA (VA)')return palette.blue;
    return palette.muted;
  };
  const methodLabel=name=>String(name).replace('π₀.₅','pi0.5');

  function table(label,columns,rows,unit,options={}){
    const first=options.first||'Method';
    const highlight=options.highlight??-1;
    const ranking=options.ranking!==false;
    const best=columns.map((_,i)=>{
      const vals=rows.map(row=>row[i+1]).filter(value=>typeof value==='number');
      return vals.length?Math.max(...vals):null;
    });
    const body=rows.map((row,rowIndex)=>{
      const values=row.slice(1);
      return `<tr class="${rowIndex===highlight?'highlight':''}"><th scope="row">${esc(methodLabel(row[0]))}</th>${values.map((value,i)=>{
        const winner=ranking&&typeof value==='number'&&best[i]===value?' winner':'';
        const shown=typeof value==='number'?(Number.isInteger(value)?String(value):value.toFixed(1)):value==null?'—':esc(value);
        return `<td class="${winner.trim()}" data-value="${esc(shown)}">${shown}</td>`;
      }).join('')}</tr>`;
    }).join('');
    return `<div class="data-head"><span>${esc(label)}</span><span>${esc(unit)}</span></div><div class="table-pan" tabindex="0" role="region" aria-label="${esc(label)} ${esc(unit)}"><table><thead><tr><th scope="col">${esc(first)}</th>${columns.map(column=>`<th scope="col">${esc(column)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
  }

  function stat(label,value,note,accent='purple'){
    return `<div class="chart-stat chart-stat-${accent}"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(note)}</small></div>`;
  }

  function metricBars(rows,scale,limit=4,minVal=0){
    const span=scale-minVal;
    return rows.filter(row=>row[1]!=null).slice(0,limit).map(row=>{
      const [name,value]=row;
      const width=Math.max(4,Math.min(100,100*(value-minVal)/span));
      return `<div class="bar-row" style="--bar-width:${width.toFixed(1)}%;--bar-color:${methodColor(name)}"><span class="bar-label">${esc(methodLabel(name))}</span><span class="bar-track" data-tip="${esc(methodLabel(name))} · ${esc(value)} of ${scale} trials"><i></i></span><b>${scale===80?esc(value):percent(value)}</b></div>`;
    }).join('');
  }

  function realChart(s){
    return `<div class="web-chart web-chart-real" aria-label="Real robot successful trials, shown on a 20 to 80 trial scale"><div class="chart-head"><div><span class="chart-kicker">Physical trials</span><h4>Successes across four tasks</h4></div><span class="chart-help">20–80 trials scale · 20 / task</span></div><div class="chart-rows"><div class="axis-scale--real" aria-hidden="true"><div class="axis-ticks"><span>20</span><span>40</span><span>60</span><span>80</span></div></div>${metricBars(s.rows,80,3,20)}<div class="real-gap-note"><b>+19 vs pi0.5</b><span>·</span><b>+23 vs Fast-WAM</b><span>(axis starts at 20)</span></div></div><div class="task-chip-row"><span>WARM task totals</span>${s.columns.map((label,i)=>`<span class="task-chip"><b>${esc(s.rows[0][i+2])}/20</b>${esc(label)}</span>`).join('')}</div></div>`;
  }

  function rmbenchChart(s){
    const model=s.rows.find(row=>row[0]==='WARM');
    const memory=s.rows.find(row=>row[0]==='MemoryWAM');
    const mn=values=>values.slice(-4).reduce((sum,value)=>sum+value,0)/4;
    const modelMn=mn(model),memoryMn=mn(memory);
    const taskShort=['Observe + pick up','Rearrange blocks','Put back block','Swap blocks','Swap T','Battery try','Blocks ranking try','Cover blocks','Press button'];
    return `<div class="web-chart web-chart-rmbench" aria-label="RMBench task success comparison"><div class="chart-stat-grid">${stat('Overall',percent(s.value),'9 tasks · 900 rollouts','purple')}${stat('M(n)',percent(modelMn),'MemoryWAM '+percent(memoryMn),'teal')}${stat('Battery Try',percent(model[7]),'MemoryWAM '+percent(memory[7]),'orange')}</div><div class="chart-head chart-head-inline"><div><span class="chart-kicker">Task-level comparison</span><h4>Effect-guided recall keeps useful history in reach</h4></div><span class="chart-help">0–100% scale · Δ vs MemoryWAM</span></div><div class="axis-scale--tasks" aria-hidden="true"><div class="axis-ticks"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div></div><div class="task-bars">${taskShort.map((label,i)=>{const w=model[i+2],m=memory[i+2],d=w-m,cls=d>=10?'major':d>0?'gain':'';const dTxt=d>0?`+${d}`:d===0?'0':`${d}`;return `<div class="task-bar-row"><span class="task-bar-label">${esc(label)}</span><div class="task-bar-pair"><span class="mini-bar model" data-tip="WARM · ${label} · ${w}%" style="--bar-width:${w}%"><i></i><b>${w}</b></span><span class="mini-bar memory" data-tip="MemoryWAM · ${label} · ${m}%" style="--bar-width:${m}%"><i></i><b>${m}</b></span></div><span class="task-delta ${cls}">${dTxt} pp</span></div>`;}).join('')}</div><div class="chart-legend"><span><i style="background:${palette.model}"></i>WARM</span><span><i style="background:${palette.teal}"></i>MemoryWAM</span><span class="chart-footnote">M(n) uses four tasks requiring several past observations.</span></div></div>`;
  }

  function liberoChart(s){
    const shown=['WARM','WLA-0','LingBot-VA','pi0.5'];
    const rows=shown.map(label=>s.rows.find(row=>row[0]===label||row[0].includes(label)||(label==='pi0.5'&&row[0].includes('π')))).filter(Boolean);
    const model=s.rows.find(row=>row[0]==='WARM');
    const minVal=90,span=10;
    const scaled=v=>Math.max(4,Math.min(100,(v-minVal)/span*100));
    return `<div class="web-chart web-chart-libero" aria-label="LIBERO suite success comparison on a 90 to 100 percent scale"><div class="chart-stat-grid">${stat('Overall',percent(s.value),'40 tasks · 2,000 rollouts','purple')}${stat('Long',percent(model[5]),'lowest WARM suite score','teal')}${stat('Spatial',percent(model[2]),'WARM suite score','orange')}</div><div class="chart-head chart-head-inline"><div><span class="chart-kicker">Four suite small multiples</span><h4>One policy stays above 98.8% in every suite</h4></div><span class="chart-help">Success rate · 90–100% scale</span></div><div class="suite-grid">${s.columns.map((suite,i)=>`<div class="suite-card"><h5>${esc(suite)}</h5><div class="suite-bars">${rows.map(row=>{const value=row[i+2];return `<div class="suite-row" data-tip="${esc(methodLabel(row[0]))} · ${suite} · ${value.toFixed(1)}%" style="--bar-width:${scaled(value).toFixed(1)}%;--bar-color:${methodColor(row[0])}"><span>${esc(methodLabel(row[0]))}</span><i></i><b>${value.toFixed(1)}</b></div>`;}).join('')}</div><div class="suite-scale" aria-hidden="true"><div class="axis-ticks"><span>90</span><span>95</span><span>100%</span></div></div></div>`).join('')}</div><div class="chart-legend"><span><i style="background:${palette.model}"></i>WARM</span><span><i style="background:${palette.teal}"></i>Reference methods</span><span class="chart-footnote">Axes start at 90% to highlight suite-level differences. Full table below.</span></div></div>`;
  }

  function benchmarkChart(s,index){
    if(index===0)return realChart(s);
    if(index===1)return rmbenchChart(s);
    return liberoChart(s);
  }

  function render(index){
    const s=studies[index];
    $$('.metric').forEach((button,i)=>selected(button,index===i));
    const panel=$('#result-panel');
    const lead=index===0?'Each physical task has 20 trials per method. WARM uses the history of the episode to choose the destination before it reuses a motion.':index===1?'The nine-task benchmark reports task success, with the four M(n) tasks requiring several past observations.':'LIBERO reports 50 rollouts for each of 40 tasks under one policy per control interface.';
    panel.innerHTML=`<div class="result-intro"><div class="analysis"><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><p class="source-line">${esc(s.source)}</p></div><div class="result-callout"><span>Paper result</span><strong>${esc(s.value)}${esc(s.unit)}</strong><small>${esc(s.note)}</small></div><p class="result-context">${esc(lead)}</p></div>${benchmarkChart(s,index)}`;
    const rows=s.rows.map(row=>[row[0],...row.slice(2),row[1]]);
    const detail=index===0?'Each task has 20 trials per method.':index===1?'100 rollouts per task. M(1) covers the first five tasks and M(n) covers the four history-dependent tasks. A dash marks an unreported score.':'Each suite covers ten tasks with 50 rollouts each. Reference methods follow their published protocols.';
    const sheet=$('#breakdown');
    sheet.hidden=index===0;
    sheet.innerHTML=index===0?'':table(tableRefs[index], [...s.columns,index===0?'Total':'Mean'], rows,index===0?'Successful trials':'Success rate (%)',{highlight:0})+`<div class="data-note"><span>${esc(detail)} Bold values mark the best score, including ties.</span><span class="scroll-note">Scroll for more →</span></div>`;
    sheet.dataset.study=index;
    noteOverflow(sheet);
  }

  const metrics=$('#metrics');
  studies.forEach((s,index)=>{
    const button=document.createElement('button');
    button.className='metric';
    button.setAttribute('aria-controls','result-panel breakdown');
    button.innerHTML=`<span class="metric-name">${esc(s.name)} ${icon('arrow','down')}</span><span class="metric-number">${esc(s.value)}<span>${esc(s.unit)}</span></span><span class="metric-note">${esc(s.note)}</span>`;
    button.onclick=()=>render(index);
    metrics.appendChild(button);
    const trigger=$(`[data-eval="${index}"]`);
    if(trigger)trigger.addEventListener('click',()=>render(index));
  });
  render(0);

  function noteOverflow(root){
    root.querySelectorAll('.table-pan').forEach(p=>p.parentNode.classList.toggle('overflows',p.scrollWidth>p.clientWidth+1));
  }

  const chartTip=document.createElement('div');
  chartTip.className='chart-tooltip';
  chartTip.setAttribute('role','status');
  chartTip.hidden=true;
  document.body.appendChild(chartTip);
  function moveTip(event){
    const x=Math.min(innerWidth-chartTip.offsetWidth-14,event.clientX+14);
    const y=Math.max(12,event.clientY-chartTip.offsetHeight-14);
    chartTip.style.left=`${Math.max(12,x)}px`;
    chartTip.style.top=`${y}px`;
  }
  function showTip(target,event){
    if(!target?.dataset.tip)return;
    chartTip.textContent=target.dataset.tip;
    chartTip.hidden=false;
    chartTip.classList.add('visible');
    moveTip(event);
  }
  function hideTip(){
    chartTip.classList.remove('visible');
    chartTip.hidden=true;
  }
  document.addEventListener('pointerover',event=>showTip(event.target.closest?.('[data-tip]'),event));
  document.addEventListener('pointermove',event=>{
    const target=event.target.closest?.('[data-tip]');
    if(target)showTip(target,event);else hideTip();
  });
  document.addEventListener('pointerout',event=>{
    if(!event.relatedTarget?.closest?.('[data-tip]'))hideTip();
  });
  document.addEventListener('focusin',event=>{
    const target=event.target.closest?.('[data-tip]');
    if(target){showTip(target,{clientX:target.getBoundingClientRect().left,clientY:target.getBoundingClientRect().top});}
  });
  document.addEventListener('focusout',event=>{
    if(!event.relatedTarget?.closest?.('[data-tip]'))hideTip();
  });

  const ablationRows=P.ablation.rows;
  $('#ablation-grid').innerHTML=table('Table 3',P.ablation.columns,ablationRows,'Success rate (%)',{highlight:2})+'<small>Put Back Block, Rearrange Blocks, Press Button and Battery Try. Each task uses 50 paired starts. WARM completes 175/200 trials, compared with 156/200 for Visual-R and 162/200 for Static-R.</small>';

  function bankChart(){
    const rows=[['WARM',85.0,87.5,2.5],['ReCAP',80.5,73.5,-7.0]];
    const start=65,span=30,scale=value=>((value-start)/span*100);
    return `<div class="web-chart study-chart bank-chart" aria-label="Bank expansion comparison on a 65 to 95 percent scale"><div class="chart-head"><div><span class="chart-kicker">Figure 3A</span><h4>Adding experiences changes the policies differently</h4></div><span class="chart-help">Same 200 starts · 65–95% scale</span></div><div class="slope-meta"><div class="slope-legend"><span><i class="slope-key base"></i>Base bank</span><span><i class="slope-key expanded"></i>Expanded bank</span></div><span class="slope-scale-note">Success rate (%)</span></div><div class="slope-scale" aria-hidden="true"><span></span><div class="slope-scale-track"><span>65</span><span>75</span><span>85</span><span>95%</span></div><span></span></div><div class="slope-list">${rows.map(row=>{const base=scale(row[1]),end=scale(row[2]),direction=row[3]<0?'negative':'positive';return `<div class="slope-row"><span class="slope-name">${row[0]}</span><div class="slope-line" role="img" aria-label="${row[0]} changes from ${row[1].toFixed(1)} to ${row[2].toFixed(1)} percent"><span class="slope-point base" style="--point:${base.toFixed(1)}%"><b>${row[1].toFixed(1)}</b><small>base</small></span><span class="slope-connector ${direction}" style="--start:${Math.min(base,end).toFixed(1)}%;--span:${Math.abs(end-base).toFixed(1)}%"></span><span class="slope-point expanded" style="--point:${end.toFixed(1)}%"><b>${row[2].toFixed(1)}</b><small>expanded</small></span></div><strong class="delta ${direction}"><span aria-hidden="true">${row[3]<0?'←':'→'}</span>${row[3]>0?'+':''}${row[3].toFixed(1)} pp</strong></div>`;}).join('')}</div><p class="chart-note slope-note"><b>Gap widens from 4.5 to 14.0 pp</b><span>after the bank expands (axis starts at 65%)</span></p></div>`;
  }

  function selectionChart(){
    return `<div class="web-chart study-chart selection-chart" aria-label="Action selection and refinement flow"><div class="chart-head"><div><span class="chart-kicker">Figure B.1</span><h4>Useful actions enter before refinement</h4></div><span class="chart-help">120 restored states</span></div><div class="flow-cards"><div class="flow-card"><strong>45</strong><span>useful proposals</span><small>after joint search</small></div><div class="flow-arrow" aria-hidden="true">→</div><div class="flow-card flow-card-accent"><strong>42</strong><span>make progress</span><small>after refinement</small></div><div class="flow-arrow" aria-hidden="true">→</div><div class="flow-card flow-card-soft"><strong>67</strong><span>progress states</span><small>including 25 repaired misses</small></div></div><div class="coverage-split"><div><b>19</b><span>newly covered by joint search</span></div><div><b>15 / 19</b><span>useful action selected</span></div><div><b>+12</b><span>hits over visual-only search</span></div></div></div>`;
  }

  function retrievalChart(){
    const conditions=[['Normal',96.0,92.5],['Random',90.3,79.5],['Similar',85.6,61.8]];
    const start=50,span=50,shown=v=>Math.max(4,Math.min(100,(v-start)/span*100));
    return `<div class="web-chart study-chart retrieval-chart" aria-label="Retrieval robustness with distractors on a 50 to 100 percent scale"><div class="chart-head"><div><span class="chart-kicker">Figure C.1</span><h4>Effect checks preserve success under similar distractors</h4></div><span class="chart-help">Success rate · 50–100% scale</span></div><div class="axis-ticks axis-scale--grouped" aria-hidden="true"><span>50%</span><span>60%</span><span>70%</span><span>80%</span><span>90%</span><span>100%</span></div><div class="grouped-bars">${conditions.map(row=>`<div class="grouped-bar"><div class="grouped-label"><b>${row[0]}</b><span>+${(row[1]-row[2]).toFixed(1)} pp gap</span></div><div class="grouped-track"><span class="group-bar model" data-tip="Effect comparison · ${row[0]} · ${row[1].toFixed(1)}%" style="--bar-width:${shown(row[1]).toFixed(1)}%"><i></i><b>${row[1].toFixed(1)}</b></span><span class="group-bar muted" data-tip="No explicit comparison · ${row[0]} · ${row[2].toFixed(1)}%" style="--bar-width:${shown(row[2]).toFixed(1)}%"><i></i><b>${row[2].toFixed(1)}</b></span></div></div>`).join('')}</div><div class="chart-legend"><span><i style="background:${palette.model}"></i>Effect comparison</span><span><i style="background:${palette.muted}"></i>No explicit comparison</span><span class="chart-footnote">Axis starts at 50%. Similar distractors leave a 23.8-point advantage.</span></div></div>`;
  }

  function gateChart(){
    const rows=[['Normal',.54,.03],['Random',.46,0],['Similar',.52,0]];
    return `<div class="web-chart study-chart gate-chart" aria-label="Gate medians by proposal applicability"><div class="chart-head"><div><span class="chart-kicker">Figure C.2</span><h4>The gate separates useful from unsuitable actions</h4></div><span class="chart-help">Median gate value</span></div><div class="gate-groups">${rows.map(row=>`<div class="gate-group"><h5>${row[0]}</h5><div class="gate-bars"><span class="gate-bar applicable" data-tip="${row[0]} · applicable median · ${row[1].toFixed(2)}" style="--bar-height:${row[1]*100}%"><i></i><b>${row[1].toFixed(2)}</b><small>applicable</small></span><span class="gate-bar inapplicable" data-tip="${row[0]} · inapplicable median · ${row[2].toFixed(2)}" style="--bar-height:${row[2]*100}%"><i></i><b>${row[2].toFixed(2)}</b><small aria-label="inapplicable">in-<br>applicable</small></span></div></div>`).join('')}</div><div class="chart-note"><b>50.5%</b> of unsuitable actions are rejected under similar distractors, while 8.3% of applicable actions are rejected.</div></div>`;
  }

  function adaptiveChart(){
    const rows=[['Normal',95.8,95.2,.7],['Random',90.3,85.7,4.7],['Similar',85.3,74.0,11.3]];
    const windowStart=60,windowSpan=40;
    const shown=value=>Math.max(4,Math.min(100,(value-windowStart)/windowSpan*100));
    return `<div class="web-chart study-chart adaptive-chart" aria-label="Learned and constant utility comparison, success rate shown from 60 to 100 percent"><div class="chart-head"><div><span class="chart-kicker">Figure C.2</span><h4>Learned reliance matters most when retrieval is hard</h4></div><span class="chart-help">Success rate · 60–100% scale</span></div><div class="adaptive-scale" aria-hidden="true"><div class="axis-ticks"><span>60%</span><span>70%</span><span>80%</span><span>90%</span><span>100%</span></div></div><div class="adaptive-rows">${rows.map(row=>`<div class="adaptive-row"><span>${row[0]}</span><div class="adaptive-track"><span class="adaptive-bar learned" data-tip="Learned utility · ${row[0]} · ${row[1].toFixed(1)}%" style="--bar-width:${shown(row[1]).toFixed(1)}%"><i></i><b>${row[1].toFixed(1)}</b></span><span class="adaptive-bar constant" data-tip="Constant utility · ${row[0]} · ${row[2].toFixed(1)}%" style="--bar-width:${shown(row[2]).toFixed(1)}%"><i></i><b>${row[2].toFixed(1)}</b></span></div><strong>+${row[3].toFixed(1)} pp</strong></div>`).join('')}</div><div class="chart-legend"><span><i style="background:${palette.model}"></i>Learned utility</span><span><i style="background:${palette.orange}"></i>Constant utility</span><span class="chart-footnote">Axis starts at 60%. Similar-distractor gap: 11.3 points.</span></div></div>`;
  }

  const chartBuilders={bank:bankChart,selection:selectionChart,retrieval:retrievalChart,gate:gateChart,adaptive:adaptiveChart};
  const evidence=[
    {tab:'Bank expansion',ref:'Figure 3',title:'What if the library changes?',body:'Adding demonstrations from other tasks changes the composition of the shared bank. WARM rises from 85.0% to 87.5% on the expanded bank, while ReCAP falls to 73.5%.',more:'With the target skill present, WARM gains 20 points on Press Button and 20 on Battery Try over Closed-I. After removing the skill, WARM stays within three points of Closed-I on both tasks and remains 11 and 9 points above Static-R.',note:'Four tasks, 50 paired starts each for expansion. Skill removal uses 100 starts per task. The original figure reports 85.0% → 87.5% for WARM and 80.5% → 73.5% for ReCAP.',figures:['bank_composition'],chart:'bank'},
    {tab:'Action selection',ref:'Figure B.1',title:'Where do useful actions enter?',body:'Joint search finds a useful action in 19 states missed by visual search and loses coverage in four others. In 15 of those 19 newly covered states, the selector picks a useful action.',more:'With scoring fixed, hits rise from 33 to 45. After refinement, 42 of the 45 useful proposals still make progress and WARM repairs 25 of the other 75 proposals, giving 67 progress states.',note:'120 restored states, 30 per task. Each adapted proposal runs for up to 32 commands before replanning.',figures:['selection_progress'],chart:'selection'},
    {tab:'Distractors',ref:'Figure C.1',title:'When similar actions mislead',body:'Under similar distractors, WARM reaches 85.6% success, compared with 61.8% when retrieval has no explicit effect comparison. The gap is 23.8 points.',more:'Across normal, random and similar retrieval, the effect comparison reports 96.0%, 90.3% and 85.6%. The corresponding no-comparison values are 92.5%, 79.5% and 61.8%.',note:'Task-aware retrieval on Put Back Block and Press Button. The web chart exposes the exact values from the latest paper figure.',figures:['retrieval_robustness'],chart:'retrieval'},
    {tab:'Gate behavior',ref:'Figure C.2',title:'How much does the policy reuse?',body:'The median gate is 0.52 for applicable actions and 0.00 for inapplicable actions when distractors look similar. The same condition rejects 50.5% of inapplicable proposals and 8.3% of applicable ones.',more:'The learned utility improves macro success over constant utility by 0.7 points under normal retrieval, 4.7 under random distractors and 11.3 under similar distractors.',note:'Figure C.2 reports gate medians and rejection rates together with macro success as mean ± sample SD across three seeds.',figures:['gate','adaptive'],chart:'gateAdaptive'}
  ];

  function study(index){
    const e=evidence[index];
    $$('#study-menu button').forEach((button,i)=>selected(button,index===i));
    const gate=e.chart==='gateAdaptive';
    $('#insight').classList.toggle('gate-study',gate);
    const chart=gate?gateChart()+adaptiveChart():chartBuilders[e.chart]();
    $('#insight').innerHTML=`<div class="finding"><h4>${esc(e.title)}</h4><p>${esc(e.body)}</p><p>${esc(e.more)}</p></div><div class="study-grid${gate?' gate-grid':''}"><div class="study-visual">${chart}</div></div>`;
  }
  evidence.forEach((e,index)=>{
    const button=document.createElement('button');
    button.textContent=e.tab;
    button.onclick=()=>study(index);
    button.setAttribute('aria-controls','insight');
    $('#study-menu').appendChild(button);
  });
  study(0);

  const folds=[
    ['Retrieval and selection','Table 4',['Coverage','Hit if covered','Hit overall'],[['Visual + predicted','41.67','66.00','27.50'],['Joint + recorded','54.17','52.31','28.33'],['Joint + predicted','54.17','69.23','37.50']],'Rates on 120 fixed states (%)','A pool covers a state if any motion makes progress. On the same joint shortlist, predicted effects raise hits from 34 to 45.'],
    ['Predicting effects in the current scene','Table 5',['Centered MSE ↓','Order (%) ↑','Top-1 (%) ↑'],[['Recorded','0.040','45.4','22.50'],['Shuffled action','0.035','54.2','24.17'],['Predicted','0.027','63.2','30.83']],'Ranking by effect compatibility alone','Shuffling actions within the same scene reduces ordering agreement from 63.2% to 54.2%. Top-1 here uses only the effect score.'],
    ['Preserving and repairing actions','Table 6',['Repair →','Damage →','Progress (%) ↑'],[['Raw proposal','—','—','37.50'],['Closed-I','21/75','10/45','46.67'],['WARM','25/75','3/45','55.83']],'Local progress before replanning','Both decoders start from the same 45 useful and 75 unsuccessful proposals. WARM preserves more useful motions and repairs more misses.'],
    ['Selecting an applicable action','Table C.5',['PBB','PB','BT','Macro'],P.diagnostics.selection.rows,'All queries / covered queries (%)','The full selector makes 28.0 useful choices per task on average and reaches 59.1% accuracy within covered queries. Predicted compatibility alone reaches 20.0 / 42.1.','Selection rule'],
    ['Learned and constant utility under distraction','Table C.9',['Normal','Random','Similar','Similar drop'],P.diagnostics.utility.rows,'Success (%) and drop (points) · mean ± SD','The learned policy loses 10.5 points from normal retrieval to similar distraction. Constant utility loses 21.2 points.','Task · Utility'],
    ['Replanning time and memory','Appendix C',['Median (ms)','p95 (ms)','Allocated (GiB)'],P.diagnostics.cost.rows,'Single H100 · 100 recorded inputs','Full and pooled retrieval differ by 3.1 ms in median latency and 0.8 ms at p95, with 0.01 GiB more allocated memory for full retrieval.','Method']
  ];
  $('#more-tables').innerHTML='<p class="kicker">Detailed measurements</p>'+folds.map(([title,ref,columns,rows,unit,body,first='Method'])=>`<details class="fold"><summary>${esc(title)}${icon('plus')}</summary><div class="readout"><p>${esc(body)}</p><div>${table(ref,columns,rows,unit,{first,highlight:rows.length-1})}<div class="data-note scroll-note">Scroll for more →</div></div></div></details>`).join('');
  $$('#more-tables details').forEach(details=>details.addEventListener('toggle',()=>{if(details.open)noteOverflow(details)}));
  addEventListener('resize',()=>noteOverflow(document));
  document.fonts?.ready.then(()=>noteOverflow(document));
})();
