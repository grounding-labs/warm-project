'use strict';
(()=>{
  const studies=[
    {name:'Real robot',value:'63',unit:'/80',note:'4 tasks · 20 trials each',scale:80,
     title:'Remembering where and when',
     body:'WARM completed 15 of 20 trials on each of the two tasks that depend on history. On Return to Plate it completed seven more trials than the strongest baseline. On Same-Order Retrieval it completed six more.',
     protocol:'Successful trials with a single PiPER arm. WARM used task-aware retrieval in these physical experiments.',
     cols:['Banana to box','Duck to box','Return to plate','Same-order retrieval'],
     rows:[['WARM',63,17,16,15,15],['π₀.₅',44,14,13,8,9],['Fast-WAM',40,13,12,7,8]]},
    {name:'RMBench',value:'85.6',unit:'%',note:'9 tasks · 900 rollouts',scale:100,
     title:'Using more than one observation',
     body:'On the four tasks requiring several past observations, WARM averaged 87.0% versus 81.5% for MemoryWAM. The largest difference came from Battery Try, where feedback from a failed insertion helps determine the next move.',
     protocol:'Mean success across nine tasks, 100 trials each. WARM used one shared policy. Baselines use published protocols. WLA-0 reports only the last four tasks.',
     cols:['Observe and Pick Up','Rearrange Blocks','Put Back Block','Swap Blocks','Swap T','Battery Try','Blocks Ranking Try','Cover Blocks','Press Button'],
     rows:[['WARM',85.6,33,92,100,100,97,65,99,96,88],['MemoryWAM',83,27,100,100,100,94,41,100,98,87],['DIM-WAM',69.8,13,99,98,96,97,48,87,56,34],['EventVLA (VA)',67.8,21,96,95,96,87,35,81,97,3],['HiMem-WAM',26.3,28,33,32,38,27,28,24,19,8],['Fast-WAM',5.9,0,0,0,0,7,20,26,0,0],['π₀.₅',10.4,9,13,11,24,15,16,6,0,0],['WLA-0',null,null,null,null,null,null,45,23,84,74]]},
    {name:'LIBERO',value:'99.3',unit:'%',note:'40 tasks · 2,000 rollouts',scale:100,
     title:'One policy across four suites',
     body:'WARM completed 1,986 of 2,000 rollouts. Success reached at least 98.8% in every suite, including LIBERO-Long, where several manipulation steps must succeed in sequence.',
     protocol:'Mean success across 40 tasks, 50 trials each. Reference scores follow the published evaluation protocols.',
     cols:['Spatial','Object','Goal','Long'],
     rows:[['WARM',99.3,99.2,100,99.2,98.8],['WLA-0',98.6,99,100,97.8,97.6],['LingBot-VA',98.5,98.5,99.6,97.2,98.5],['HiMem-WAM',97.7,98.2,99.8,98.4,94.5],['Motus',97.7,96.8,99.8,96.6,97.6],['Fast-WAM',97.6,98.2,100,97,95.2],['π₀.₅',96.9,98.8,98.2,98,92.4],['π₀',94.1,96.8,98.8,95.8,85.2]]}
  ];
  const labelFor=(v,s,avg=false)=>v===null?'—':s.scale===80?String(v):v.toFixed(avg||s.name==='LIBERO'?1:0)+'%';
  function render(selectedIndex){
    const s=studies[selectedIndex],real=s.scale===80;
    $$('.metric').forEach((button,i)=>selected(button,i===selectedIndex));
    const caption=real?'Successful trials out of 80':'Mean success rate';
    const bars=s.rows.slice(0,4).map(([method,score])=>`<div class="barline"><span>${method}</span><span class="track"><i style="width:${score*100/s.scale}%"></i></span><b>${labelFor(score,s,true)}</b></div>`).join('');
    $('#result-panel').innerHTML=`<div class="analysis"><h3>${s.title}</h3><p>${s.body}</p></div>
      <div class="comparison"><p class="label">${caption}</p>${bars}<small>${s.protocol}</small></div>`;
    const allRows=s.rows.map((r,i)=>`<tr><th scope="row">${r[0]}</th>${r.slice(2).map(v=>`<td>${labelFor(v,s)}</td>`).join('')}<td><b>${labelFor(r[1],s,true)}</b></td></tr>`).join('');
    $('#breakdown').innerHTML=`<div class="table-pan" tabindex="0" role="region" aria-label="${s.name} detailed scores"><table>
      <thead><tr><th scope="col">${s.name}</th>${s.cols.map(h=>`<th scope="col">${h}</th>`).join('')}<th scope="col">${real?'Total':'Mean'}</th></tr></thead>
      <tbody>${allRows}</tbody></table></div>
      <small>${real?'Each task column counts successful trials out of 20.':s.name==='RMBench'?'Task success rates. A dash indicates an unreported result. EventVLA uses visual anchors (VA). Overall means follow the reported precision.':'Each suite includes 10 tasks. Values show success rates.'}</small>`;
    $('#details summary span').textContent='View '+(s.name==='LIBERO'?'suite':'task')+' breakdown';
  }
  for(const [i,s] of studies.entries()){
    const b=document.createElement('button');
    b.className='metric';b.setAttribute('aria-controls','result-panel breakdown');
    b.innerHTML=`<span class="metric-name">${s.name}${icon('arrow','down')}</span><span class="metric-number">${s.value}<span>${s.unit}</span></span><span class="metric-note">${s.note}</span>`;
    b.onclick=()=>render(i);
    $('#metrics').appendChild(b);
  }
  render(0);
  $('#hits').innerHTML=[['Visual + predicted',33],['Joint + recorded',34],['Joint + predicted',45]].map(([name,count])=>`<div class="barline"><span>${name}</span><span class="track"><i style="width:${count/120*100}%"></i></span><b>${count}/120</b></div>`).join('');
  $('#skills').innerHTML=`<table><thead><tr><th>Action guidance</th><th>Press Button</th><th>Battery Try</th></tr></thead>
    <tbody><tr><th>Fixed (Static-R)</th><td>57%</td><td>37%</td></tr><tr><th>Off (Closed-I)</th><td>65%</td><td>45%</td></tr><tr><th>Adaptive (WARM)</th><td>68%</td><td>46%</td></tr></tbody></table>`;
})();
