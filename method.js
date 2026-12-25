'use strict';
/* The walk-through illustrates the mechanism with a selectable starting plate.
   It never runs inference or assigns measured scores to the illustrations. */
(()=>{
  const steps=[
    {title:'Read the history',name:'Predict the required change',body:'Before looking at demonstrations, WARM reads the instruction, the current view and earlier interactions. The pickup tells it which plate matters. It predicts what should change next.'},
    {title:'Search by effect',name:'Retrieve 32 events',body:'WARM keeps 24 close visual matches. It fills eight more places using both appearance and the change each past action produced. A reach toward the original plate can now enter the shortlist.'},
    {title:'Reassess each action',name:'Compare predicted effects',body:'A reach that once worked can fall short from a new starting pose. WARM adapts each motion, predicts its effect here and compares it with the same goal it used for search.'},
    {title:'Control reuse',name:'Gate and refine',body:'Even the best candidate can be a poor fit. One gate controls how much it shapes the starting sample and each step of refinement. WARM keeps its own history, executes a few commands and replans.'}
  ];
  let current=0, origin=2, closed=false,auto=!reduced.matches,visible=false;
  const stage=$('#stage'),diagram=$('#diagram'), buttons=[], duration=4500;
  const svgHead=`<defs>
   <linearGradient id="wood" x1="0.1" y1="0" x2="0.7" y2="1"><stop stop-color="#f1e6d7"/><stop offset="1" stop-color="#ddc6ab"/></linearGradient>
   <linearGradient id="clay" x1=".15" x2=".4" y1="0" y2="1"><stop stop-color="#e3ded4"/><stop offset="1" stop-color="#fffefa"/></linearGradient>
   <linearGradient id="yellow" x1=".55" x2=".32" y1="0" y2="1"><stop stop-color="#fff18a"/><stop offset=".36" stop-color="#ffd631"/><stop offset="1" stop-color="#e49d09"/></linearGradient>
   <linearGradient id="jaw" x1="0" x2=".4" y1="0" y2="1"><stop stop-color="#797976"/><stop offset=".7" stop-color="#303431"/></linearGradient>
   <pattern id="grain" viewBox="0 0 92 20" width="92" height="20" patternUnits="userSpaceOnUse"><path d="M0 4h60M68 4h24M9 14h77" stroke="#8a6642" stroke-opacity=".08" stroke-width="1.2"/></pattern>
   <filter id="drop" x="-35%" y="-35%" width="170%" height="185%"><feDropShadow dx="0" dy="4" stdDeviation="2.6" flood-color="#512512" flood-opacity=".24"/></filter>
   <g id="fruit" filter="url(#drop)">
    <path d="M-21 5Q-4 14 14-11L16-17L20-16L20-9Q14 25-20 11Q-25 8-21 5" fill="url(#yellow)" stroke="#b7870d" stroke-width=".85"/>
    <path d="M-17 8Q5 16 17-8" stroke="#fff4a0" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M15-17l5 1M-22 6l-1 3" stroke-width="2.9" stroke-linecap="round" stroke="#754523"/>
   </g>
   <g id="dish" filter="url(#drop)"><circle r="35" cy="2" fill="#bbb3aa"/><circle r="35" fill="#fafaf8" stroke="#fff"/><circle r="29" fill="url(#clay)" stroke="#ede8e2"/><path d="M-29-10a31 31 0 0 1 35-20" stroke="#fff" fill="none" stroke-width="2"/></g>
   <g id="grip"><rect x="-9" y="-16" width="18" height="20" rx="4" fill="url(#jaw)"/><rect x="-25" y="-6" width="50" height="13" rx="4" fill="#373c3a"/><path d="M-22 4v19m44-19v19" stroke="#292f2e" stroke-linecap="round" stroke-width="7"/><rect x="-12" y="-12" width="24" height="4" rx="1" fill="#a083ff"/><circle r="2.5" fill="#a6a6a6"/></g>
   <marker id="pointer" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10 2 5Z" fill="#7454db"/></marker>
  </defs>`;
  const plates=[[53,73],[126,143],[199,73]], center=[126,67];
  const put=(id,xy,extra='')=>`<use href="#${id}" x="${xy[0]}" y="${xy[1]}" ${extra}/>`;
  const txt=(x,y,s,size=16,weight=550,anchor='middle',color='var(--ink)')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" style="font:${weight} ${size}px var(--font);letter-spacing:-.015em">${s}</text>`;
  const arrow=(x,y)=>`<path d="M${x} ${y}h27m-9-9 9 9-9 9" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  function pathTo(i,short=false){
    const [x,y]=plates[i],r=short ? .53 : 1;
    return `M126 67 Q${126+(x-126)*.6+(i===1?29:0)} ${i===1?87:15} ${126+(x-126)*r} ${67+(y-67)*r}`;
  }
  const path=(d,yes,delay=0)=>`<path d="${d}" fill="none" stroke="${yes?'#7454db':'#68655e'}" stroke-opacity="${yes?1:.68}" stroke-dasharray="${yes?'none':'4 5'}" stroke-width="${yes?3.5:2.3}" stroke-linecap="round" ${yes?'marker-end="url(#pointer)"':''} /><circle r="${yes?4:3}" fill="${yes?'#7454db':'#58584f'}"><animateMotion dur="2.6s" begin="${delay}s" repeatCount="indefinite" path="${d}" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="linear"/></circle>`;
  function board(x,y,scale,type){
    const dest=plates[origin];
    let paths='',fruit=put('fruit',type==='past'?dest:center),ring=true;
    if(type==='now'){
      const dx=dest[0]-126,dy=dest[1]-67;
      fruit=`<g>${fruit}<animateTransform attributeName="transform" type="translate" begin="0s" dur="1.6s" fill="freeze" calcMode="spline" keyTimes="0;0.23;1" keySplines="0 0 1 1;.33 .05 .25 1" values="${dx} ${dy};${dx} ${dy};0 0"/></g>`;
      ring=false;
    }
    if(type==='goal'||type==='rank'||type==='finish'){
      if(type==='rank'){
        paths=path(pathTo((origin+1)%3),false,.15)+path(pathTo(origin,true),false,.35);
      }
      if(type==='finish'&&closed){
        ring=false;
        paths=`<circle cx="126" cy="67" r="27" stroke="#917456" stroke-width="2" stroke-dasharray="4 5" fill="none"/>`;
      }else paths+=path(pathTo(origin),true);
    }
    if(type==='finish'&&!closed){
      const d=pathTo(origin);
      fruit=`<g>${put('fruit',[0,0])}${put('grip',[0,-19])}<animateMotion dur="3.4s" repeatCount="indefinite" path="${d}" keyPoints="0;0;1;1" keyTimes="0;.15;.75;1" calcMode="linear"/></g>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${scale})"><rect width="252" height="200" rx="19" fill="url(#wood)"/><rect width="252" height="200" rx="19" fill="url(#grain)"/>
    ${plates.map(p=>put('dish',p)).join('')}
    ${ring?`<circle cx="${dest[0]}" cy="${dest[1]}" r="39.5" stroke="#6747cc" stroke-width="2.5" fill="none" stroke-dasharray="5 4"><animateTransform attributeName="transform" type="rotate" from="0 ${dest.join(' ')}" to="360 ${dest.join(' ')}" dur="45s" repeatCount="indefinite"/></circle>`:''}
    ${paths}${fruit}</g>`;
  }
  function construct(index){
    const which=['left','front','right'][origin], direction=[-174,90,6][origin];
    if(index===0)return txt(156,33,'Earlier',18,630)+txt(464,33,'Now',18,630)+board(30,52,1,'past')+arrow(296,151)+board(338,52,1,'now')+txt(310,295,'Goal: return the banana to the '+which+' plate.',18,590);
    if(index===1){
      let slots='';
      for(let i=0;i<32;i++){
        const col=i%8,row=Math.floor(i/8),active=i>=24,rot=active?direction+[-22,-8,0,14,-12,15,11,1][col]:[-173,104,16,-157,95,22,81,150,-9][(i*7+row)%9];
        slots+=`<g transform="translate(${334+col*32} ${80+row*34})"><g class="slot" style="animation-delay:${i*.037}s"><rect x="-13" y="-13" width="27" height="27" rx="6" fill="${active?'#e4ddff':'var(--subtle)'}"/><path d="M-6 0H6m-5-5 5 5-5 5" transform="rotate(${rot})" stroke-linecap="round" fill="none" stroke="${active?'#5733ad':'var(--muted)'}" stroke-width="2"/></g></g>`;
      }
      return txt(156,37,'Required change',18,620)+txt(446,37,'32 candidate events',18,620)+board(35,57,.95,'goal')+arrow(282,153)+slots+
      txt(447,232,'24 by appearance',16,510)+txt(447,255,'8 by view + effect',16,610,'middle','var(--rust)')+txt(310,299,'Search for motions toward the '+which+' plate.',17,540);
    }
    if(index===2){
      const labels=['Wrong plate','Falls short','Matches the goal'];
      return txt(188,36,'Adapted motions',18,620)+board(45,55,1.12,'rank')+txt(463,36,'Predicted effects',18,620)+
        labels.map((s,i)=>`<g class="slot" style="animation-delay:${.4+i*.55}s"><rect x="361" y="${65+69*i}" width="216" height="54" rx="13" fill="${i===2?'var(--light)':'var(--faint)'}" stroke="${i===2?'var(--accent)':'var(--line)'}"/><path d="${i===2?'M-7 0l5 5L8-6':'M-5-5l10 10M-5 5 5-5'}" transform="translate(387 ${92+69*i})" stroke="${i===2?'var(--rust)':'var(--muted)'}" stroke-width="2.3" stroke-linecap="round" fill="none"/>${txt(408,98+69*i,s,17,550,'start',i===2?'var(--rust)':'var(--ink)')}</g>`).join('')+txt(310,306,'Which motion reaches the '+which+' plate from here?',17);
    }
    const c=closed?'var(--soft)':'var(--rust)';
    return board(330,52,1,'finish')+
      txt(163,43,'One gate, two inputs',18,650)+
      txt(44,93,'Starting sample',17,570,'start')+txt(280,93,closed?'Noise':'Guided',15,600,'end',c)+
      txt(44,164,'Event context',17,570,'start')+txt(280,164,closed?'Off':'On',15,600,'end',c)+
      [107,178].map(y=>`<rect x="44" y="${y}" width="236" height="12" rx="6" fill="var(--subtle)"/><rect class="fillgate" x="44" y="${y}" width="${closed?0:171}" height="12" rx="6" fill="var(--accent)"/>`).join('')+
      txt(456,33,closed?'Generate from history':'Refine the motion',17,640)+
      txt(310,300,closed?'The gate closes. Episode history stays available.':'The recalled reach guides the return to the '+which+' plate.',17,520);
  }
  let last=0,elapsed=0,req=0;
  const progress=()=>buttons[current].querySelector('.step-progress');
  function frame(now){
    if(!auto||!visible||blocked()){last=req=0;return;}
    if(last)elapsed+=Math.min(200,now-last);
    last=now;
    if(elapsed>=duration){setStep((current+1)%4);elapsed=0;}
    progress().style.transform=`scaleX(${elapsed/duration})`;
    req=requestAnimationFrame(frame);
  }
  function schedule(){
    const b=$('#auto-step');
    label(b,auto?'Pause walkthrough':'Play walkthrough');
    b.innerHTML=icon(auto?'pause':'play');
    const run=visible&&!blocked();
    if(run&&auto&&!req)req=requestAnimationFrame(frame);
    const graphic=diagram.querySelector('svg');
    if(graphic){
      if(!run||!auto||reduced.matches){
        if((reduced.matches||!auto)&&graphic.getCurrentTime()<.07)graphic.setCurrentTime(3.75);
        graphic.pauseAnimations();
      }else graphic.unpauseAnimations();
    }
    stage.classList.toggle('still',!auto||reduced.matches);
  }
  function draw(){
    const item=steps[current];
    $('#mobile-text').textContent=item.body;
    $('#stage-name').textContent=`0${current+1} / 04   ·   ${item.name}`;
    diagram.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.name}. The banana started on the ${['left','front','right'][origin]} plate." viewBox="0 0 620 324">${svgHead}${construct(current)}</svg>`;
    if(current===3){
      const control=document.createElement('button');
      control.className='gate-control';control.textContent=closed?'Enable reuse':'Close gate';
      control.onclick=()=>{
        closed=!closed;elapsed=0;draw();$('.gate-control').focus({preventScroll:true});
      };
      diagram.appendChild(control);
    }
    schedule();
  }
  function setStep(i){
    current=i;closed=false;elapsed=0;
    buttons.forEach((b,j)=>{
      b.setAttribute('aria-expanded',String(j===current));
      b.querySelector('.step-progress').style.transform='scaleX(0)';
      b.querySelector('use').setAttribute('href',i===j?'#arrow':'#plus');
    });
    draw();
  }
  steps.forEach((item,i)=>{
    const b=document.createElement('button');b.className='step';
    b.innerHTML=`<span class="step-progress"></span><span class="step-heading"><span class="step-no">0${i+1}</span>${item.title}${icon('plus')}</span><span class="step-copy">${item.body}</span>`;
    b.setAttribute('aria-controls','diagram');
    b.addEventListener('click',()=>setStep(i));
    $('#steps').appendChild(b);buttons.push(b);
  });
  $$('#plates button').forEach((b,i)=>{
    selected(b,i===origin);
    b.onclick=()=>{origin=i;elapsed=0;$$('#plates button').forEach((btn,j)=>selected(btn,j===origin));draw();};
  });
  $('#next-step').onclick=()=>setStep((current+1)%4);
  $('#back-step').onclick=()=>setStep((current+3)%4);
  $('#auto-step').onclick=()=>{auto=!auto;schedule()};
  $('#replay-step').onclick=()=>{elapsed=0;auto=true;draw()};
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()},{threshold:.22}).observe(stage);
  reduced.addEventListener('change',()=>{auto=!reduced.matches;schedule()});
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('overlaychange',schedule);
  setStep(0);
})();
