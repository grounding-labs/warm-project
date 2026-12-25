'use strict';
(()=>{
  const main=$('#hero-film'), inset=$('#monitor-film'), motion=$('#hero-motion');
  const marks=[0,13,33,39,45],rail=$('.chapter-rail');
  let heroActive=false,wantPlay=!reduced.matches&&!dataSaver,mediaReady=false;
  let lastIndex=-1;
  tasks.forEach((task,i)=>{
    const b=document.createElement('button');
    b.innerHTML='<i></i>';b.style.flexGrow=marks[i+1]-marks[i];
    label(b,'Jump to '+task.name);
    b.onclick=()=>{
      const seek=()=>{main.currentTime=marks[i]+.01;align();};
      if(main.readyState>=1)seek();else main.addEventListener('loadedmetadata',seek,{once:true});
      wantPlay=true;sync();
    };
    rail.appendChild(b);
  });
  const segments=Array.from(rail.children);
  function align(){
    if(inset.readyState>0&&Math.abs(inset.currentTime-main.currentTime)>.16&&!inset.seeking)inset.currentTime=main.currentTime;
  }
  function updateTime(){
    const tick=main.currentTime||0;
    const n=Math.max(0,marks.slice(0,-1).filter(v=>tick>=v).length-1);
    if(n!==lastIndex){
      $('#hero-caption').textContent=tasks[n].name;
      segments.forEach((b,i)=>selected(b,i===n));lastIndex=n;
    }
    segments.forEach((b,i)=>{
      const place=Math.max(0,Math.min(1,(tick-marks[i])/(marks[i+1]-marks[i])));
      b.firstElementChild.style.transform='scaleX('+place+')';
    });
    $('#timecode').textContent='00:'+String(Math.floor(tick)).padStart(2,'0')+' / 00:45';
    align();
  }
  function showState(){
    const off=main.paused;
    motion.innerHTML=icon(off?'play':'pause');label(motion,off?'Play highlights':'Pause highlights');
  }
  function primeHeroMedia(){
    if(mediaReady||reduced.matches||dataSaver)return;
    mediaReady=true;
    if(main.dataset.src){main.preload='auto';main.src=main.dataset.src;main.load();}
    window.setTimeout(()=>{
      if(inset.dataset.src){inset.preload='auto';inset.src=inset.dataset.src;inset.load();}
    },260);
    sync();
  }
  function sync(){
    const go=wantPlay&&heroActive&&!blocked();
    if(go&&mediaReady){
      main.muted=inset.muted=true;
      main.play().then(()=>{if(!main.paused&&inset.readyState>=2)inset.play().catch(()=>{});}).catch(()=>{if(main.paused&&heroActive&&!blocked()){wantPlay=false;showState();}});
    }else{main.pause();inset.pause();}
    animateScene();
  }
  main.addEventListener('timeupdate',updateTime);
  main.addEventListener('seeking',align);
  main.addEventListener('play',showState);
  main.addEventListener('pause',showState);
  main.addEventListener('waiting',()=>inset.pause());
  main.addEventListener('playing',()=>{align();if(inset.readyState>=2)inset.play().catch(()=>{})});
  inset.addEventListener('canplay',()=>{if(!main.paused&&heroActive&&!blocked()){align();inset.play().catch(()=>{});}});
  motion.onclick=()=>{wantPlay=main.paused;if(!mediaReady)primeHeroMedia();else sync()};
  $('#enlarge').onclick=()=>openVideo(-1,{time:main.currentTime});
  $('#monitor').onclick=()=>openVideo(-1,{view:'wrist',time:main.currentTime});
  new IntersectionObserver(([e])=>{heroActive=e.isIntersecting;if(heroActive&&!mediaReady)primeHeroMedia();sync()},{threshold:.06}).observe($('.cinema'));
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('overlaychange',sync);
  reduced.addEventListener('change',()=>{wantPlay=!reduced.matches;sync()});
  window.setTimeout(primeHeroMedia,120);
  updateTime();showState();

  // Low-contrast paths in the page background are decorative. Robot footage stays unobstructed.
  const canvas=$('#traces'),ctx=canvas.getContext('2d');
  let W,H,timer=0,prev=0;
  function size(){
    const dpr=Math.min(devicePixelRatio,1.5);
    W=canvas.clientWidth;H=canvas.clientHeight;
    canvas.width=W*dpr;canvas.height=H*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    draw(0);
  }
  function draw(t){
    ctx.clearRect(0,0,W,H);
    const isDark=document.documentElement.dataset.theme==='dark';
    const gradient=ctx.createLinearGradient(0,0,W,0);
    if(isDark){
      gradient.addColorStop(0,'#b590f0');gradient.addColorStop(.32,'#e89c60');gradient.addColorStop(.64,'#6ecfb0');gradient.addColorStop(1,'#7bb9dc');
    }else{
      gradient.addColorStop(0,'#8c6bc4');gradient.addColorStop(.32,'#e28a46');gradient.addColorStop(.64,'#3da080');gradient.addColorStop(1,'#5e9fc4');
    }
    ctx.strokeStyle=gradient;ctx.lineWidth=isDark?1.0:1.15;
    for(let i=0;i<24;i++){
      const s=i/23;
      ctx.beginPath();
      ctx.moveTo(-1,H*(.55+.21*s+Math.sin(t*.48+.8*s)*.055));
      ctx.bezierCurveTo(W*.21,H*(1.1-s*.15),W*(.46+.12*Math.sin(t*.19)),H*(1.01-s*.35+.07*Math.sin(t*.37)),W*(.51+.10*s),H*(.22+.10*s+.1*Math.sin(t*.21+s)));
      ctx.bezierCurveTo(W*.64,H*(-.15+.43*s),W*.78,H*(.03+.25*s),W+1,H*(.63-.49*s+Math.cos(t*.29)*.10));
      ctx.globalAlpha=isDark?(.09+.17*(1-s)):(.07+.15*(1-s));ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  document.addEventListener('themechange',()=>draw(0));
  function frame(now){
    if(!heroActive||!wantPlay||blocked()||reduced.matches){timer=0;return;}
    if(now-prev>55){draw(now/1000);prev=now}
    timer=requestAnimationFrame(frame);
  }
  function animateScene(){
    if(!timer&&heroActive&&wantPlay&&!blocked()&&!reduced.matches)timer=requestAnimationFrame(frame);
  }
  new ResizeObserver(size).observe(canvas);size();

  // The two independent recordings are compared by task stage, not wall-clock time.
  const shots=$$('.still-shot'),pair=$('.pair'),seq=$('#play-pair');
  const narrative=[
    'The banana starts on the right in A and on the front plate in B.',
    'Both bananas are at the center. Which plate should each return to?',
    'The robot returns each banana to its original plate.'
  ];
  const sequenceStepMs=2000;
  let interval=0,phase=1;
  function selectPhase(p){
    phase=p;pair.dataset.phase=p;
    $$('.story-tabs button').forEach((btn,i)=>selected(btn,p===i));
    $('#narration').textContent=narrative[p];
    shots.forEach((shot,i)=>{
      const img=shot.querySelector('img');
      img.src='assets/images/plate'+(i?'-dark':'')+'-'+p+'.jpg';
      img.alt='Trial '+(i?'B':'A')+' — '+(p===1?'banana in the center':'banana on the '+(i?'front':'right')+' plate');
      if(!reduced.matches)img.animate([{opacity:.52,transform:'scale(1.018)'},{opacity:1,transform:'scale(1)'}],{duration:480,easing:'ease-out'});
    });
  }
  function endSequence(){
    clearInterval(interval);interval=0;
    seq.innerHTML=icon('reset')+'Play sequence';
  }
  seq.onclick=()=>{
    if(interval){endSequence();return;}
    selectPhase(0);
    seq.innerHTML=icon('pause')+'Pause sequence';
    interval=setInterval(()=>{if(phase===2)endSequence();else selectPhase(phase+1);},sequenceStepMs);
  };
  $$('.story-tabs button').forEach((btn,i)=>btn.onclick=()=>{endSequence();selectPhase(i)});
  shots.forEach(shot=>shot.onclick=()=>{endSequence();openVideo(0,{table:shot.dataset.layout,view:'ext'});});
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)endSequence()}).observe(pair);

  const figures={
    architecture:['Figure 2','WARM architecture','The same forecast guides retrieval and action selection. A single gate scales how much of the selected motion enters both inputs to the action decoder.'],
    overview:['Figure 1','Experience reuse in a world action model','Changing the pickup changes the correct return. The policy uses history to search for a suitable action and predict how well it will work in the current scene. Each radar axis is scaled to the best score for that task.'],
    read_mask:['Figure A.1','Two reads of the same episode','WARM first reads the episode without seeing any candidate. The second read adds the selected event. The difference between these reads isolates the information supplied by that event.'],
    physical_scenarios:['Figure C.3','Executed and retrieved motions'],
    real_world:['Figure 4','Simulation examples and real-robot performance','Two successful simulation sequences, two real-robot sequences and the successful-trial summary for four physical tasks.'],
    real_world_sequences:['Figure 4','Simulation and physical execution sequences','The sequence panels show two successful simulation runs and two successful physical runs with retrieved-event context and wrist close-ups.'],
    bank_composition:['Figure 3','Changing the demonstration bank'],
    selection_progress:['Figure B.1','Action selection and refinement'],
    retrieval_robustness:['Figure C.1','Robustness to misleading events'],
    gate:['Figure C.2a','Gate by proposal applicability'],
    adaptive:['Figure C.2b','Learned versus constant utility']
  };
  // Percentages refer to the original four labeled regions of Figure 2.
  const tour=[
    ['Find useful motions',0,0,38.5,69.5,
     'The pickup tells WARM which plate to aim for. Alongside 24 visual neighbors, it retrieves eight events using both appearance and the change each action produced.'],
    ['Predict the outcome',39.4,0,21.9,69.5,
     'WARM adapts each motion to the current pose. It checks whether the predicted change matches the original goal, even when a reach looks right.'],
    ['Decide how much to reuse',62,0,38,69.5,
     'A single gate controls two paths into the action model. A useful proposal can guide both the initial sample and the context used to refine it.'],
    ['Keep the history',0,69.5,38.5,25.2,
     'If the gate closes, generation starts from noise. The robot can still use the pickup it saw earlier to identify the correct plate.'],
    ['Act and observe',39.3,69.5,60.7,25.2,
     'Only the first few commands are executed. The new observation and the executed motion enter the history before the next search.']
  ];
  const guide=$('#guide'),guideBox=$('#guide-actions'),guideNext=$('#guide-next'),guideStop=$('#guide-stop');
  const lens=$('.lens'),note=$('#figure-note'),normal=()=>figures.architecture;
  const tourStepMs=3200;
  let point=-1,running=false,userPausedGuide=false,handle=0,inView=false;
  function describe(part,body){
    note.innerHTML=`<b>${part}</b><span>${body}</span>`;
  }
  function timerForGuide(){
    clearTimeout(handle);
    if(!running || !inView || blocked() || point<0 || figKey!=='architecture')return;
    handle=setTimeout(()=>{
      focusPart((point+1)%tour.length);
    },tourStepMs);
  }
  function guideState(){
    const name=running?'Pause':point===-1?'Play guide':'Resume';
    guide.innerHTML=icon(running?'pause':'play')+name;
    label(guide,name+' — architecture walkthrough');
    guideNext.hidden=guideStop.hidden=point<0;
    guideNext.disabled=false;
    timerForGuide();
  }
  function focusPart(i){
    point=i;
    const [title,x,y,w,h,body]=tour[i];
    Object.assign(lens.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
    lens.classList.add('on');
    describe((i+1)+' / '+tour.length+' · '+title,body);
    guideState();
  }
  function finishGuide(){
    point=-1;running=false;lens.classList.remove('on');
    describe(normal()[0],normal()[2]);guideState();
  }
  function maybeAutoStartGuide(){
    if(inView && figKey==='architecture' && !reduced.matches && !userPausedGuide && !blocked() && !running){
      running=true;
      focusPart(point<0?0:point);
    }
  }
  guide.onclick=()=>{
    running=!running;
    userPausedGuide=!running;
    if(point===-1){
      focusPart(0);
      const box=$('#original'),bounds=box.getBoundingClientRect();
      if(bounds.top<header.offsetHeight||bounds.bottom>innerHeight)box.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
    }else guideState();
  };
  guideStop.onclick=()=>{userPausedGuide=true;finishGuide();guide.focus({preventScroll:true});};
  guideNext.onclick=()=>{running=false;userPausedGuide=true;focusPart((point+1)%tour.length);};
  new IntersectionObserver(([e])=>{
    inView=e.isIntersecting;
    if(inView)maybeAutoStartGuide();
    else timerForGuide();
  },{threshold:.22}).observe($('#original'));
  document.addEventListener('overlaychange',()=>{if(!blocked())maybeAutoStartGuide();else timerForGuide();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)maybeAutoStartGuide();else timerForGuide();});
  reduced.addEventListener('change',()=>{if(reduced.matches){running=false;timerForGuide();}else maybeAutoStartGuide();});

  let figKey='architecture',firstInline=true;
  const vectorFigureNames={architecture:'architecture',overview:'overview',read_mask:'read_mask',physical_scenarios:'physical_scenarios',real_world:'real_world',real_world_sequences:'real_world'};
  const figureSource=key=>vectorFigureNames[key]?`assets/images/vector/${vectorFigureNames[key]}.svg?v=2`:'assets/images/'+key+'.webp'+(key==='overview'?'?v=5':'');
  const inlineFigureSource={
    architecture:{src:'assets/images/vector/architecture.svg?v=2'},
    overview:{src:'assets/images/vector/overview.svg?v=2'},
    read_mask:{src:'assets/images/vector/read_mask.svg?v=2'}
  };
  function setInlineFigureSource(img,key){
    const source=inlineFigureSource[key]||{src:figureSource(key)};
    img.loading='eager';
    img.src=source.src;
    img.dataset.vectorLoaded='true';
    if(source.srcset){img.srcset=source.srcset;img.sizes=source.sizes||'';}
    else{img.removeAttribute('srcset');img.removeAttribute('sizes');}
  }
  function showFig(key,src){
    const dest=zoomArea.querySelector('img'),info=figures[key];
    dest.alt=info[2]||info[1];dest.src=src||figureSource(key);
    $('#figure-title').textContent=info[0]+' · '+info[1];
    zoom(false);figure.showModal();syncModal();
  }
  function inlineFig(key){
    finishGuide();guideBox.hidden=key!=='architecture';figKey=key;
    $$('#model-tabs button').forEach(b=>selected(b,key===b.dataset.figure));
    const img=$('#diagram-image img'),info=figures[key];
    const skipInitialArchitecture=firstInline&&key==='architecture'&&!img.dataset.vectorLoaded;
    if(!skipInitialArchitecture)setInlineFigureSource(img,key);
    img.dataset.active=key;
    firstInline=false;
    img.alt=info[2];
    describe(info[0],info[2]);
    if(key==='architecture')maybeAutoStartGuide();
    if(!reduced.matches)img.animate([{opacity:.2},{opacity:1}],{duration:340,easing:'ease-out'});
  }
  $$('#model-tabs button').forEach(b=>b.onclick=()=>{if(b.dataset.figure==='architecture')userPausedGuide=false;inlineFig(b.dataset.figure);});
  $$('details').forEach(details=>details.addEventListener('toggle',()=>{
    if(details.open)details.querySelectorAll('img[loading="lazy"]').forEach(img=>{img.loading='eager';});
  }));
  const vectorLoader=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.loading='eager';vectorLoader.unobserve(entry.target);}
  }),{rootMargin:'1200px 0px'});
  $$('img[src*=".svg"][loading="lazy"]').forEach(img=>vectorLoader.observe(img));
  const primeVectorImages=()=>$$('img[src*=".svg"][loading="lazy"]').forEach(img=>{
    const rect=img.getBoundingClientRect();
    if(rect.top<innerHeight+1200&&rect.bottom>-1200)img.loading='eager';
  });
  addEventListener('scroll',primeVectorImages,{passive:true});
  addEventListener('resize',primeVectorImages);
  const methodLoader=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){
      const img=$('#diagram-image img');
      setInlineFigureSource(img,figKey);
      img.dataset.active=figKey;
      methodLoader.disconnect();
    }
  },{rootMargin:'1400px 0px'});
  methodLoader.observe($('#original'));
  $('#see-figure').onclick=$('#diagram-image').onclick=()=>showFig(figKey);
  document.addEventListener('click',e=>{
    const fig=e.target.closest('[data-fig]');if(fig)showFig(fig.dataset.fig,fig.closest('.plots')?fig.querySelector('img')?.src:null);
  });
  inlineFig('architecture');
  // Make the reveal progressive, keeping content visible if scripting is disabled.
  if(!reduced.matches){
    const io=new IntersectionObserver(items=>items.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('arrived');io.unobserve(e.target)}
    }),{rootMargin:'0px 0px -4% 0px',threshold:0});
    $$('.story,.demos .section-bar,.gallery,.principles,.paper-plate,.walkthrough,.results h2,.metrics,.evidence,.deep').forEach(el=>{
      el.classList.add('waiting');io.observe(el);
    });
  }
})();
