'use strict';
(()=>{
  const studies=[
    {name:'Real robot',value:'63',unit:'/80',note:'4 tasks · 20 trials each',scale:80,
     title:'Remembering where and when',
     body:'The largest gains came when the correct move depended on the pickup location or placement order. WARM succeeded in 15 of 20 trials on each task, seven more than π₀.₅ on Return to Plate and six more on Same-Order Retrieval.',
     cols:['Banana to box','Duck to box','Return to plate','Same-order retrieval'],
     rows:[['WARM',63,17,16,15,15],['π₀.₅',44,14,13,8,9],['Fast-WAM',40,13,12,7,8]]},
    {name:'RMBench',value:'86.6',unit:'%',note:'9 tasks · 900 rollouts',scale:100,
     title:'Using more than one observation',
     body:'After 12,500 updates across all nine tasks, one WARM policy succeeded in 779 of 900 trials and matched or exceeded the best score on eight tasks. On the four tasks requiring several past observations, it averaged 87.3% versus 81.5% for MemoryWAM. The largest gain came on Battery Try (65% vs. 41%), where feedback can rule out repeating an earlier attempt.',
     cols:['Observe and Pick Up','Rearrange Blocks','Put Back Block','Swap Blocks','Swap T','Battery Try','Blocks Ranking Try','Cover Blocks','Press Button'],
     rows:[['WARM',86.6,33,100,100,100,97,65,100,96,88],['MemoryWAM',83,27,100,100,100,94,41,100,98,87],['DIM-WAM',69.8,13,99,98,96,97,48,87,56,34],['EventVLA (VA)',67.8,21,96,95,96,87,35,81,97,3],['HiMem-WAM',26.3,28,33,32,38,27,28,24,19,8],['Fast-WAM',5.9,0,0,0,0,7,20,26,0,0],['π₀.₅',10.4,9,13,11,24,15,16,6,0,0],['WLA-0',null,null,null,null,null,null,45,23,84,74]]},
    {name:'LIBERO',value:'99.3',unit:'%',note:'40 tasks · 2,000 rollouts',scale:100,
     title:'One policy across four suites',
     body:'WARM completed 1,986 of 2,000 rollouts. Success reached at least 98.8% in every suite, including LIBERO-Long, where several manipulation steps must succeed in sequence.',
     cols:['Spatial','Object','Goal','Long'],
     rows:[['WARM',99.3,99.2,100,99.2,98.8],['WLA-0',98.6,99,100,97.8,97.6],['LingBot-VA',98.5,98.5,99.6,97.2,98.5],['HiMem-WAM',97.7,98.2,99.8,98.4,94.5],['Motus',97.7,96.8,99.8,96.6,97.6],['Fast-WAM',97.6,98.2,100,97,95.2],['π₀.₅',96.9,98.8,98.2,98,92.4],['π₀',94.1,96.8,98.8,95.8,85.2]]}
  ];
  const labels=['Figure 4c','Table 2','Table 1'];
  const methods=studies.map(s=>s.rows);
  const metrics=$('#metrics');
  function table(label,cols,rows,unit,options={}){
    const {index=0,ranking=false,avg=false}=options;
    const best=ranking ? cols.map((_,i)=>Math.max(...rows.map(r=>r[i+1]??-Infinity))) : [];
    const fmt=(num,i)=>{
      if(typeof num==='string')return num;
      if(num===null)return '—';
      return avg && (i===cols.length-1 || label==='Table 1')?num.toFixed(1):String(num);
    };
    const contents=rows.map(([n,...arr],j)=>`<tr class="${j===index?'highlight':''}"><th scope="row">${n}</th>${arr.map((num,i)=>`<td class="${ranking && best[i]===num?'winner':''}">${fmt(num,i)}</td>`).join('')}</tr>`).join('');
    return `<div class="data-head"><span>${label}</span><span>${unit}</span></div><div class="table-pan" tabindex="0" role="region" aria-label="${label} · ${unit}"><table><thead><tr><th scope="col">${options.first||'Method'}</th>${cols.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${contents}</tbody></table></div>`;
  }
  function render(i){
    const s=studies[i],real=i===0;
    $$('.metric').forEach((btn,j)=>selected(btn,i===j));
    const sub=real?'Successful trials out of 80':'Mean success rate';
    const entries=methods[i].filter(r=>r[1]!=null).slice(0,4);
    const bars=entries.map(([n,val])=>`<div class="barline"><span>${n}</span><span class="track"><i style="width:${100*val/s.scale}%"></i></span><b>${real?val:val.toFixed(1)+'%'}</b></div>`).join('');
    const div=$('#result-panel');
    div.innerHTML=`<div class="analysis"><h3>${s.title}</h3><p>${s.body}</p></div><div class="comparison"><p class="label">${sub}</p>${bars}</div>`;
    const rows=s.rows.map(([n,overall,...values])=>[n,...values,overall]);
    const detail=real?'Each task has 20 trials per policy.':i===1?'100 rollouts per task. A dash marks an unreported score. EventVLA (VA) uses visual anchors. Its published mean is 67.8%, while the rounded task scores average 67.9%.':'Each suite covers ten tasks with 50 rollouts each. Reference methods follow their published protocols.';
    const sheet=$('#breakdown');
    sheet.innerHTML=table(labels[i],[...s.cols,real?'Total':'Mean'],rows,real?'Successful trials':'Success rate (%)',{ranking:true,avg:!real})+
      `<div class="data-note"><span>${detail} Bold values mark the best score, including ties.</span><span class="scroll-note">Scroll for more →</span></div>`;
    sheet.dataset.study=i;
    if(i===1){
      const pan=sheet.querySelector('.table-pan');
      const ths=[...pan.querySelectorAll('thead th')];
      const groups=pan.querySelector('thead').insertRow(0);
      groups.className='memory-groups';
      groups.innerHTML='<th scope="col" rowspan="2">Method</th><th scope="colgroup" colspan="5">One past observation</th><th scope="colgroup" colspan="4">Multiple past observations</th><th scope="col" rowspan="2">Mean</th>';
      ths[0].remove();
      ths.at(-1).remove();
      ths.forEach((th,k)=>{if(k>0&&k<10)th.innerHTML=th.innerHTML.replace(/ /g,'<wbr> ')});
    }
    noteOverflow(sheet);
  }
  function noteOverflow(root){
    for(const p of root.querySelectorAll('.table-pan'))p.parentNode.classList.toggle('overflows',p.scrollWidth>p.clientWidth+1);
  }
  for(const [i,s] of studies.entries()){
    const b=document.createElement('button');
    b.className='metric';b.setAttribute('aria-controls','result-panel breakdown');
    b.innerHTML=`<span class="metric-name">${s.name} ${icon('arrow','down')}</span>
      <span class="metric-number">${s.value}<span>${s.unit}</span></span><span class="metric-note">${s.note}</span>`;
    b.onclick=()=>render(i);
    metrics.appendChild(b);
    $('[data-eval="'+i+'"]').addEventListener('click',()=>render(i));
  }
  render(0);
  addEventListener('resize',()=>noteOverflow(document));document.fonts.ready.then(()=>noteOverflow(document));
  $('#ablation-grid').innerHTML=table('Table 3',['PBB','RB','PB','BT','Mean'],[
    ['Visual-R',94,88,78,52,78],['Static-R',96,90,82,56,81],['WARM',100,98,86,66,87.5]
  ],'Success with the expanded bank (%)',{index:2,ranking:true,avg:true})+
    '<small>Put Back Block, Rearrange Blocks, Press Button and Battery Try. Each task uses 50 paired starts and training seed 3407.</small>';
  const evidence=[
    {tab:'Bank expansion',f:['bank_composition'],ref:'Figure 3',title:'What if the library changes?',
      body:'Adding demonstrations from other tasks raised WARM’s success rate from 85.0% to 87.5% on the same 200 starts. ReCAP fell from 80.5% to 73.5%, widening the gap from 4.5 to 14.0 points.',
      more:'With the target skill available, WARM gained 20 points on each task over Closed-I, which blocks both inputs from the bank. Removing the skill narrowed that advantage to 3 points on Press Button and 1 on Battery Try. WARM still led Static-R by 11 and 9 points, respectively.',
      note:'Four tasks, 50 paired starts each for expansion. Skill removal uses 100 starts per task. Whiskers show 95% Wilson intervals for each success rate.'},
    {tab:'Action selection',f:['selection_progress'],ref:'Figure 6',title:'Where do useful actions enter?',
      body:'Joint search found useful motions in 19 states missed by visual search and lost coverage in four others. WARM chose a useful motion in 15 of the 19 new cases. Visual search alone would have put a third of all 45 hits beyond the reach of any ranker.',
      more:'Of the 45 useful proposals, 42 still made progress after refinement. The decoder also repaired 25 of the other 75 proposals. Together that gives 67 states with progress, compared with 56 when the gate was closed.',
      note:'120 restored states, 30 per task. We measured local progress over up to 32 commands before replanning.'},
    {tab:'Distractors',f:['retrieval_robustness'],ref:'Figure 7',title:'When similar actions mislead',
      body:'A familiar-looking motion can put a block in the wrong place or repeat a button press. When visually similar events filled half the retrieval slots, WARM succeeded in 85.6% of trials versus 61.8% without the effect check.',
      more:'The gap grew from 3.5 points under normal retrieval to 23.8 with similar distractors. Checking what each motion would do in the current scene reduced the drop in success by 20.3 points, from 30.7 to 10.4.',
      note:'Task-aware retrieval on Put Back Block and Press Button, with five runs of 100 resets per task. The orange line marks the history-only policy at 68.9% (Table 14).'},
    {tab:'Gate behavior',f:['gate','adaptive'],ref:'Figure 8',title:'How much does the policy reuse?',
      body:'A motion can rank first and still be a poor fit. With visually similar distractors, the median gate was 0.52 for useful actions and 0.00 for unsuitable ones. Among proposals that passed the fixed checks, the learned score rejected 50.5% of unsuitable actions and 8.3% of useful ones.',
      more:'The success advantage over constant utility grew from 0.7 points under normal retrieval to 4.7 with random distractors and 11.3 with similar ones. In the last condition, WARM succeeded in 512 of 600 trials (85.3%) versus 444 (74.0%).',
      note:'Left, the gate median and interquartile range over 400 queries per condition (Table 20). Right, mean success ± sample SD across three training seeds in a separate experiment (Table 22). Differences use unrounded values.'}
  ];
  const charts={
    bank_composition:'Bank expansion raised WARM’s success by 2.5 points and reduced ReCAP’s by 7.0. Removing the target skill narrowed WARM’s lead over Closed-I on both tasks.',
    selection_progress:'The source of the 45 useful proposals and changes after refinement.',
    retrieval_robustness:'With similar distractors, WARM retains 85.6% success and reduces the drop by 20.3 percentage points.',
    gate:'With similar distractors, median gate strength is 0.52 for applicable actions and 0.00 for inapplicable actions.',
    adaptive:'Learned utility improves success by 0.7, 4.7 and 11.3 percentage points with normal retrieval, random distractors and similar distractors, respectively.'
  };
  function study(i){
    const e=evidence[i];
    $$('#study-menu button').forEach((b,j)=>selected(b,i===j));
    $('#insight').innerHTML=`<div class="finding"><h4>${e.title}</h4><p>${e.body}</p><p>${e.more}</p></div>
      <figure class="experiment"><div class="plots">${e.f.map(f=>`<button class="zoomable" data-fig="${f}" aria-label="Inspect ${charts[f]}"><img src="assets/images/${f}.webp${f==='bank_composition'?'?v=6':f==='adaptive'||f==='gate'?'?v=4':f==='retrieval_robustness'?'?v=3':''}" alt="${charts[f]}" loading="lazy"></button>`).join('')}</div>
      <figcaption><b>${e.ref}</b>${e.note}</figcaption></figure>`;
  }
  evidence.forEach((e,i)=>{
    const b=document.createElement('button');b.textContent=e.tab;b.onclick=()=>study(i);
    b.setAttribute('aria-controls','insight');$('#study-menu').appendChild(b);
  });
  study(0);
  const folds=[
    ['Retrieval and selection','Table 4',['Coverage','Hit if covered','Hit overall'],
      [['Visual + predicted','41.67','66.00','27.50'],['Joint + recorded','54.17','52.31','28.33'],['Joint + predicted','54.17','69.23','37.50']],
      'Rates on 120 fixed states (%)','A pool covers a state if any motion makes progress. On the same joint shortlist, comparing predicted effects instead of recorded effects raised hits from 34 to 45.'],
    ['Predicting effects in the current scene','Table 5',['Centered MSE ↓','Order (%) ↑','Top-1 (%) ↑'],
      [['Recorded','0.040','45.4','22.50'],['Shuffled action','0.035','54.2','24.17'],['Predicted','0.027','63.2','30.83']],
      'Ranking by effect compatibility alone','Shuffling actions within the same scene reduces ordering agreement from 63.2% to 54.2%. The motion itself helps distinguish which candidate will produce the intended change. Top-1 here uses only the effect score.'],
    ['Preserving and repairing actions','Table 6',['Repair ↑','Damage ↓','Progress (%) ↑'],
      [['Raw proposal','—','—','37.50'],['Closed-I','21/75','10/45','46.67'],['WARM','25/75','3/45','55.83']],
      'Local progress before replanning','Both decoders start from the same 45 useful and 75 unsuccessful proposals. Compared with closing the gate, WARM preserves seven more useful motions and repairs four more misses.'],
    ['Selecting an applicable action','Table 18',['PBB','PB','BT','Macro'],
      [
        ['Uniform random','17.72 / 29.29','15.67 / 35.62','13.30 / 33.66','15.56 / 32.86'],
        ['Historical','19.50 / 32.23','17.50 / 39.77','15.00 / 37.97','17.33 / 36.66'],
        ['Predicted','23.00 / 38.02','20.50 / 46.59','16.50 / 41.77','20.00 / 42.13'],
        ['Rank + b','26.50 / 43.80','23.00 / 52.27','20.00 / 50.63','23.17 / 48.90'],
        ['Full selector','32.00 / 52.89','28.50 / 64.77','23.50 / 59.49','28.00 / 59.05']
      ],
      'All queries / covered queries (%)','Out of 200 queries per task, 121 on Put Back Block, 88 on Press Button and 79 on Battery Try had a useful action in the pool. Within those pools, adding the effect check to Rank + b raised accuracy from 48.90% to 59.05%, averaged equally across tasks. Across all 600 queries, the full selector made 168 useful choices, up from 139. Scoring by predicted effects alone yielded 120 hits versus 104 for historical effects, a 2.67-point gain.',
      {first:'Selection rule',id:'selection-accuracy'}],
    ['Learned and constant utility under distraction','Table 22',['Normal ↑','Random ↑','Similar ↑','Drop ↓'],
      [
        ['PBB · Learned','99.3 ± 0.6','94.3 ± 2.1','89.0 ± 2.6','10.3 ± 2.5'],
        ['PBB · Constant','99.0 ± 1.0','89.7 ± 2.3','78.3 ± 3.1','20.7 ± 2.1'],
        ['PB · Learned','92.3 ± 2.1','86.3 ± 2.5','81.7 ± 2.1','10.7 ± 2.1'],
        ['PB · Constant','91.3 ± 2.5','81.7 ± 3.1','69.7 ± 2.9','21.7 ± 1.2'],
        ['Macro · Learned','95.8 ± 1.2','90.3 ± 2.1','85.3 ± 2.0','10.5 ± 1.3'],
        ['Macro · Constant','95.2 ± 1.8','85.7 ± 2.1','74.0 ± 2.8','21.2 ± 1.0']
      ],
      'Success (%) and drop (points) · mean ± SD','The learned policy lost 10.5 points from normal retrieval to similar distraction. The constant control lost 21.2 points, a further 10.7 points. Each seed uses 100 trials per task and condition. For the macro rows, we average both tasks within each seed, then report the mean and sample SD across three seeds. We compute differences before rounding.',
      {first:'Task · Utility',index:4,id:'learned-utility'}],
    ['Replanning time and memory','Appendix C',['Median (ms)','p95 (ms)','Allocated (GiB)'],
      [['Fast-WAM release','366.3','381.8','23.31'],['Pooled','476.5','501.1','23.61'],['Full','473.4','500.3','23.62']],
      'Single H100 · 100 recorded inputs','We trained two separate controls for 8,000 updates each and matched their retrieval workload. Full and Pooled averaged 69.0% and 56.5% success on Press Button and Battery Try, a 12.5-point gap. The same two checkpoints differed by 3.1 ms in median latency and 0.8 ms at p95. Fast-WAM is a separate release reference.']
  ];
  $('#more-tables').innerHTML='<p class="kicker">Detailed measurements</p>'+folds.map(([title,ref,columns,rows,unit,body,meta={}])=>{
    const first=meta.first || (ref==='Table 5'?'Effect estimate':'Method');
    const grid=table(ref,columns,rows,unit,{index:meta.index??rows.length-1,first});
    const attrs=meta.id?` id="${meta.id}"`:'';
    return `<details class="fold"${attrs}><summary>${title}${icon('plus')}</summary><div class="readout"><p>${body}</p><div>${grid}<div class="data-note scroll-note">Scroll for more →</div></div></div></details>`;
  }).join('');
  $$('#more-tables details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)noteOverflow(d)}));
})();
