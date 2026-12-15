(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const cases = window.MTV_CASES;
  const symbols = {
    file: '<path d="M6 2.5h8L19.5 8v13.5h-15v-19zM14 3v5h5M8 12h8M8 16h6"/>',
    data: '<ellipse cx="12" cy="5.5" rx="8.5" ry="3.5"/><path d="M3.5 5.5v13c0 4.5 17 4.5 17 0v-13M3.5 12c0 4.5 17 4.5 17 0"/>',
    box: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4"/>',
    upRight: '<path d="M6 18 18 6M6 6h12v12"/>', down: '<path d="m6 9 6 6 6-6"/>',
    up: '<path d="M12 20V4m-7 7 7-7 7 7"/>', left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>', close: '<path d="m5 5 14 14M19 5 5 19"/>',
    edit: '<path d="m16.5 3.5 4 4M4 16 17 3a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1 1-5ZM13 21h8"/>',
    keep: '<path d="M4 11V9a5 5 0 0 1 5-5h11l-3-3M20 4l-3 3M20 13v2a5 5 0 0 1-5 5H4l3-3M4 20l3 3"/>',
    play: '<path d="M6 4.5a1 1 0 0 1 1.5-.9l12 7.5a1 1 0 0 1 0 1.8l-12 7.5a1 1 0 0 1-1.5-.9z" stroke="none" fill="currentColor"/>',
    pause: '<path fill="currentColor" stroke="none" d="M5.5 4h4.7v16H5.5zm8.3 0h4.7v16h-4.7z"/>',
    advance: '<path d="M3 5v14l10-7zM16 5v14M21 5v14"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    split: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M12 2v20M5.5 12h3m7 0h3"/>',
    splitArrows: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4"/>',
    expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
    mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5M21 10l-5 5"/>',
    sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/>',
    copy: '<rect x="9" y="9" width="12.5" height="12.5" rx="2"/><path d="M15 6V4.5a2 2 0 0 0-2-2H4.5a2 2 0 0 0-2 2V13a2 2 0 0 0 2 2H6"/>',
    check: '<path d="m4 12 5 5L20 6"/>'
  };
  const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+symbols[name]+'</svg>';
  $$('[data-icon]').forEach(el => {el.innerHTML = icon(el.dataset.icon)});
  document.addEventListener('click',e => {
    $$('.popover[open]').forEach(p => {
      if (!p.contains(e.target) || e.target.closest('a,button')) p.open=false;
    });
  });
  document.addEventListener('keydown',e => {
    if(e.key==='Escape'){
      $$('.popover[open]').forEach(p => {p.open=false; p.querySelector('summary').focus()});
    }
  });

  const copyButton = $('#copy-bibtex');
  if (copyButton) {
    const citation = $('#citation code');
    const copyStatus = $('#copy-status');
    let copyTimer;
    copyButton.hidden = false;
    copyButton.onclick = async () => {
      try {
        await navigator.clipboard.writeText(citation.textContent);
        copyButton.classList.add('copied');
        copyButton.innerHTML = icon('check') + 'Copied';
        copyStatus.textContent = 'BibTeX copied to clipboard.';
      } catch {
        window.getSelection().selectAllChildren(citation);
        copyButton.classList.remove('copied');
        copyButton.textContent = 'Copy manually';
        copyStatus.textContent = 'BibTeX selected. Use your device’s copy command.';
      }
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyButton.classList.remove('copied');
        copyButton.innerHTML = icon('copy') + 'Copy';
        copyStatus.textContent = '';
      }, 2500);
    };
  }

  // Only the four videos currently displayed are attached to the player.
  const sourceLabel = 'Source (Turn 0)';
  const names = [sourceLabel,'MiniMax-H3','H3–Pika','MTVEdit'];
  const keys = ['source','h3','pika','mtv'];
  const seek = $('#seek');
  const modal = $('#lightbox');
  const state = {
    mode:'normal', index:{normal:0,keep:0}, turn:10, track:-1, speed:1, sequence:false,
    playing:!matchMedia('(prefers-reduced-motion: reduce)').matches,
    visible:false, seeking:false, loading:false, error:false, split:false, grid:false
  };
  let validTime=124/24, revision=0, frameRequest=0, restartAt=0;
  function current() {return cases[state.mode][state.index[state.mode]]}
  const caseKey=entry=>entry.path.split('/').slice(-2).join('-');
  const initial=new URLSearchParams(location.search);
  for(const [mode,list] of Object.entries(cases)) {
    const index=list.findIndex(entry=>caseKey(entry)===initial.get('case'));
    if(index<0) continue;
    state.mode=mode;
    state.index[mode]=index;
    const turn=Number(initial.get('turn'));
    if(Number.isInteger(turn) && turn>=1 && turn<=10) state.turn=turn;
    state.split=initial.get('view')==='split';
    state.grid=initial.get('view')==='grid';
    break;
  }
  const baseline=$('#baseline');
  const sharedBaseline=initial.get('baseline');
  if(state.split && [...baseline.options].some(option=>option.value===sharedBaseline)){
    baseline.value=sharedBaseline;
  }
  function syncAddress({keepAnchor=false}={}) {
    if(!/^https?:$/.test(location.protocol))return;
    const url=new URL(location.href);
    const atHome=current()===cases.normal[0] && state.turn===10 && !state.split && !state.grid;
    if(atHome) url.searchParams.delete('case');
    else url.searchParams.set('case',caseKey(current()));
    if(state.turn===10)url.searchParams.delete('turn');
    else url.searchParams.set('turn',state.turn);
    if(state.split)url.searchParams.set('view','split');
    else if(state.grid)url.searchParams.set('view','grid');
    else url.searchParams.delete('view');
    if(state.split)url.searchParams.set('baseline',baseline.value);
    else url.searchParams.delete('baseline');
    if(!keepAnchor)url.hash='examples';
    if(url.href!==location.href)history.replaceState(null,'',url);
  }
  const videos = names.map((name,i) => {
    const box = document.createElement('div');
    box.className='screen';
    box.innerHTML='<video playsinline muted preload="auto" aria-label="'+name+'"></video>'+
      '<span class="model-label">'+name+(i===3?' (Ours)':'')+'</span>'+
      '<div class="screen-buttons"><button class="sound"></button><button class="expand" title="Enlarge '+name+'" aria-label="Enlarge '+name+'">'+icon('expand')+'</button></div>';
    $('#screens').append(box);
    const video=box.querySelector('video');
    video.muted=true;
    video.disablePictureInPicture=true;
    box.querySelector('.sound').onclick = () => {
      setAudio(state.track===i ? -1 : i);
      if (!state.playing && state.track===i) setPlaying(true);
    };
    box.querySelector('.expand').onclick=video.onclick=()=>enlargeVideo(i);
    return video;
  });
  const audioButtons=$$('.sound');
  function setAudio(track) {
    state.track=track;
    videos.forEach((v,i) => {if(i!==track)v.muted=true});
    audioButtons.forEach((b,i) => {
      if(i===track)videos[i].muted=false;
      b.innerHTML=icon(i===track?'sound':'mute');
      b.setAttribute('aria-pressed',String(i===track));
      b.title=(i===track?'Mute ':'Listen to ')+names[i];
      b.setAttribute('aria-label',b.title);
    });
  }
  setAudio(-1);
  // Reuse the synchronized players in the split view. The original still drives the clock.
  const split=$('#split'), grid=$('#grid'), wipe=$('#wipe');
  function showComparison(){
    const left=baseline.selectedIndex;
    $('#screens').classList.toggle('split',state.split);
    $('#screens').classList.toggle('grid',state.grid);
    grid.setAttribute('aria-pressed',String(state.grid));
    grid.title=state.grid?'Show four videos in one row':'Show two rows of larger videos';
    split.setAttribute('aria-pressed',String(state.split));
    split.title=state.split?'Show all four videos':'Compare two videos with a slider';
    wipe.hidden=$('.split-line').hidden=!state.split;
    videos.forEach((v,i)=>{
      v.parentElement.classList.toggle('left-side',i===left);
      v.parentElement.inert=state.split && i!==left && i!==3;
    });
    if(state.split && state.track!==left && state.track!==3)setAudio(-1);
    $('#wipe input').setAttribute('aria-label',names[left]+' and MTVEdit comparison divider');
    $('#wipe input').oninput();
  }
  function changeLayout(next){
    state.split=next==='split';
    state.grid=next==='grid';
    showComparison();
    syncAddress();
    if(next && $('.transport').getBoundingClientRect().bottom>window.innerHeight){
      const enoughRoom=$('.transport').getBoundingClientRect().bottom-$('#examples').getBoundingClientRect().top<window.innerHeight-36;
      $(enoughRoom?'#examples':'#screens').scrollIntoView({block:'start'});
    }
  }
  split.onclick=()=>changeLayout(state.split?'':'split');
  grid.onclick=()=>changeLayout(state.grid?'':'grid');
  baseline.onchange=()=>{
    showComparison();
    syncAddress();
  };
  $('#wipe input').oninput=()=>{
    const x=$('#wipe input').value;
    $('#screens').style.setProperty('--position',x+'%');
    $('#wipe input').setAttribute('aria-valuetext',Math.round(x)+'% '+names[baseline.selectedIndex]);
  };
  const clock = n => '0:0'+Math.floor(n);
  const clampTime = t => Math.max(0,Math.min(validTime-1/24, t));
  function moveTo(t) {
    restartAt=clampTime(t);
    for (const v of videos) if(v.readyState>=1) v.currentTime=restartAt;
    progress(restartAt);
  }
  function progress(t) {
    $('#elapsed').textContent=clock(t);
    seek.value=t;
    seek.style.setProperty('--pos',(100*t/validTime)+'%');
    seek.setAttribute('aria-valuetext',t.toFixed(2)+' seconds');
  }
  function pauseGroup(){
    cancelAnimationFrame(frameRequest);
    videos.forEach(v=>v.pause());
  }
  function canPlay(){
    return state.playing && state.visible && !document.hidden && !state.loading && !state.seeking && !state.error && !modal.open;
  }
  function sync() {
    if(!canPlay())return;
    const master=videos[0];
    const t=master.currentTime;
    if(t>=validTime-0.009 || master.ended) {
      if(state.sequence){
        if (state.turn===10) {
          setPlaying(false);
          setSequence(false);
          return;
        }
        showTurn(state.turn+1,{at:0,keepAnchor:true});
        return;
      }
      moveTo(0);
      resume();
      return;
    }
    progress(t);
    for (const v of videos.slice(1)){
      if(!v.seeking && Math.abs(v.currentTime-t)>.055) v.currentTime=t;
    }
    frameRequest=requestAnimationFrame(sync);
  }
  function resume(){
    cancelAnimationFrame(frameRequest);
    if(!canPlay()){pauseGroup();return}
    const rev=revision;
    Promise.all(videos.map(v=>v.play())).catch(err=>{
      if(rev!==revision || err.name==='AbortError') return;
      if(err.name==='NotAllowedError' && state.track!==-1){setAudio(-1);resume()}
      else setPlaying(false);
    });
    frameRequest=requestAnimationFrame(sync);
  }
  function setPlaying(on) {
    state.playing=on;
    const play=$('#play');
    play.innerHTML=icon(on?'pause':'play');
    play.title=on?'Pause all videos':'Play all videos';
    play.setAttribute('aria-label',play.title);
    if(on && videos[0].currentTime>=validTime-.02)moveTo(0);
    if(!on && !state.loading) moveTo(videos[0].currentTime);
    resume();
  }
  $('#play').onclick=()=>setPlaying(!state.playing);
  function setSequence(on){
    state.sequence=on;
    $('#advance').setAttribute('aria-pressed',String(state.sequence));
    $('#advance').title=state.sequence?'Repeat only this turn':'Play turns in order';
    if(state.sequence){
      if(state.turn===10)showTurn(1,{at:0});
      setPlaying(true);
    }
  }
  $('#advance').onclick=()=>setSequence(!state.sequence);
  $('#rate').onclick=()=>{
    const rates=[1,1.5,2,.5];
    state.speed=rates[(rates.indexOf(state.speed)+1)%rates.length];
    videos.forEach(v=>{v.defaultPlaybackRate=state.speed;v.playbackRate=state.speed});
    $('#rate').textContent=state.speed+'×';
    $('#rate').setAttribute('aria-label','Playback speed, '+state.speed+' times');
  };
  seek.addEventListener('input',()=>{
    state.seeking=true;
    pauseGroup();
    moveTo(Number(seek.value));
  });
  const endSeek=()=>{if(state.seeking){state.seeking=false;resume()}};
  for(const type of ['change','pointercancel','blur'])seek.addEventListener(type,endSeek);
  document.addEventListener('visibilitychange',resume);
  new IntersectionObserver(entries=>{
    state.visible=entries[0].isIntersecting;
    resume();
  },{threshold:0}).observe($('#screens'));

  function showTurn(turn,{at=videos[0].currentTime || 0,keepAnchor=false}={}) {
    const group=current(),keep=state.mode==='keep';
    const rev=++revision;
    state.turn=turn;
    syncAddress({keepAnchor});
    state.loading=true; state.error=false;state.seeking=false;
    $('#load-error').hidden=true;
    pauseGroup();
    restartAt=clampTime(at);
    progress(restartAt);
    $('#turn-label').textContent='Turn '+turn;
    $('#prompt').textContent=group.instructions[keep?0:turn-1];
    $('#turn-context').textContent=turn===1
      ? 'Each model starts from the same source video.'
      : 'Each model '+(keep?'reuses':'edits')+' its own output from turn '+(turn-1)+'.';
    const scores=$('#scores');
    scores.hidden=!keep;
    if(keep){
      scores.innerHTML='<strong>Pre-export ΔMS-SSIM ↑ / log-Mel L1 ↓</strong>'+group.fidelity.map((points,i)=>{
        const [s,l]=points[turn-1];
        return '<span>'+names[i+1]+' &nbsp;'+s.toFixed(3)+' / '+l.toFixed(3)+'</span>';
      }).join('');
    }
    $$('#turns button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===turn-1)));
    let waiting=videos.length;
    function ready(v) {
      if(rev!==revision) return;
      v.playbackRate=state.speed;
      v.parentElement.classList.remove('loading');
      if(--waiting>0)return;
      state.loading=false;
      moveTo(restartAt);
      resume();
    }
    const spinner=setTimeout(()=>{
      if(rev===revision && state.loading) videos.forEach(v=>v.parentElement.classList.toggle('loading',v.readyState<2));
    },380);
    videos.forEach((v,i)=>{
      const url=group.path+'/'+keys[i]+(i?'-'+turn:'')+'.mp4';
      v.onloadeddata=null;v.onerror=null;
      v.parentElement.classList.remove('loading');
      v.setAttribute('aria-label',names[i]+', '+group.name+(i?', turn '+turn:''));
      if(v.getAttribute('src')===url && v.readyState>=2){ready(v);return}
      v.onerror=()=>{
        if(rev!==revision)return;
        clearTimeout(spinner);
        state.loading=false;state.error=true;
        $('#load-error').hidden=false;
        videos.forEach(w=>w.parentElement.classList.remove('loading'));
        pauseGroup();
      };
      v.onloadeddata=()=>{v.onloadeddata=null;ready(v)};
      if(i===0 || turn===10 || i===3) v.poster=url.replace('.mp4','.jpg');
      else v.removeAttribute('poster');
      v.defaultPlaybackRate=state.speed;
      v.src=url;
      v.load();
    });
  }
  $('#reload').onclick=()=>showTurn(state.turn,{keepAnchor:true});
  function choose(index,{keepAnchor=false}={}) {
    const mode=state.mode,keep=mode==='keep',list=cases[mode];
    state.index[mode]=(index+list.length)%list.length;
    const group=current();
    names[0]=keep?'Turn 0':sourceLabel;
    $('.screen .model-label').textContent=names[0];
    baseline.options[0].textContent=names[0];
    const sourceExpand=$('.screen .expand');
    sourceExpand.title='Enlarge '+names[0];
    sourceExpand.setAttribute('aria-label',sourceExpand.title);
    setAudio(state.track);
    showComparison();
    $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    validTime=(group.bench==='MTVEdit-Bench'?121:124)/24;
    seek.max=validTime;
    $('#duration').textContent=clock(validTime);
    $('#subject').textContent=group.name;
    // Reserve the tallest instruction in this chain so the videos stay put as turns change.
    $('.instructions').replaceChildren($('#prompt'),...group.instructions.map(instruction=>{
      const measure=document.createElement('span');
      measure.setAttribute('aria-hidden','true');
      measure.textContent=instruction;
      return measure;
    }));
    $('#counter').textContent=(state.index[mode]+1)+' / '+list.length;
    $('#provenance').textContent=group.bench+'  ·  '+group.id+'  ·  '+group.kind;
    $('#selection').textContent=keep
      ? 'Selected for high MTVEdit fidelity to the decoded turn-0 reference. Keep has no pass/fail verdict.'
      : 'All three models completed every requested edit in these examples. Compare how well they preserve fine details, lighting, and the soundtrack.';
    $('#case-links').replaceChildren(...list.map((entry,i)=>{
      const b=document.createElement('button');
      b.setAttribute('aria-pressed',String(entry===group));
      b.innerHTML='<img src="'+entry.path+'/source.jpg" alt="" loading="lazy">'+entry.name+(group===entry?icon('check'):'');
      b.onclick=()=>{
        $('.selector').open=false;
        $('.selector summary').focus();
        choose(i);
      };
      return b;
    }));
    $('#turns').replaceChildren(...Array.from({length:10},(_,i)=>{
      const b=document.createElement('button');
      b.innerHTML='<img width="168" height="96" src="'+group.path+'/mtv-'+(i+1)+'.jpg" alt="">Turn '+(i+1);
      b.title=group.instructions[keep?0:i];
      b.onclick=()=>showTurn(i+1);
      return b;
    }));
    showTurn(state.turn,{at:0,keepAnchor});
  }
  $('#turns').onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const next=e.key==='Home'?1:e.key==='End'?10:(state.turn+(e.key==='ArrowLeft'?8:10))%10+1;
    $$('#turns button')[next-1].focus();showTurn(next);
  };
  $('#prev').onclick=()=>choose(state.index[state.mode]-1);
  $('#next').onclick=()=>choose(state.index[state.mode]+1);
  $$('[data-mode]').forEach(b=>b.onclick=()=>{
    if(state.mode===b.dataset.mode)return;
    state.mode=b.dataset.mode;
    choose(state.index[state.mode]);
  });
  choose(state.index[state.mode],{keepAnchor:true});
  setPlaying(state.playing);

  function lightbox(title,node){
    pauseGroup();
    $('#modal-title').textContent=title;
    $('#modal-media').replaceChildren(node);
    modal.showModal();
  }
  function enlargeVideo(i){
    const v=document.createElement('video');
    v.playsInline=true;v.controls=true;v.loop=true;v.muted=state.track!==i;
    v.defaultPlaybackRate=state.speed;
    v.src=videos[i].src;
    v.playbackRate=state.speed;
    v.currentTime=videos[0].currentTime;
    lightbox(current().name+' · '+names[i]+(i===0?'':' · Turn '+state.turn),v);
    if(state.playing)v.play().catch(()=>{});
  }
  $$('.zoom').forEach(b=>b.onclick=()=>{
    const img=b.querySelector('img').cloneNode();
    img.loading='eager';
    lightbox(b.dataset.figure==='training'?'MTVEdit training':'MTVEdit-Bench statistics',img);
  });
  $('#close').onclick=()=>modal.close();
  modal.onclick=e=>{
    if(e.target!==modal)return;
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close();
  };
  modal.onclose=()=>{
    const video=modal.querySelector('video');
    if(video){video.pause();moveTo(video.currentTime)}
    $('#modal-media').replaceChildren();
    resume();
  };

  // Each chain contains a source clip, ordered instructions and optional per-turn images.
  function setupChains(chains) {
    const clip=$('#chain-source'), options=$('.chain-options');
    const outputLink=$('#chain-outputs'), pages=$('#chain-pages');
    const asset=(entry,file)=>'assets/benchmark/'+entry.id+'/'+file;
    const operations={
      'object replace':'Object replacement','add':'Object addition','attribute':'Attribute change',
      'lighting edit':'Lighting','environment edit':'Environment','style edit':'Style',
      'motion edit':'Motion','text edit':'Text','spatial transform':'Position and size',
      'background music edit':'Music and ambience','sound effect edit':'Sound effect'
    };
    let selected;

    function showReference(ref) {
      clip.pause();
      const img=new Image();
      img.src=asset(selected,ref.file);
      img.alt=ref.alt;
      lightbox(ref.alt+' · '+turnsLabel(ref),img);
    }
    const turnsLabel=ref=>(ref.turns.length===1?'Turn ':'Turns ')+ref.turns.join(', ');
    function drawTurns(start) {
      const list=$('#chain-list'), n=selected.turns.length;
      $('#chain-length').hidden=n>5;
      $('#chain-length').textContent=n+' turns';
      pages.hidden=n<=5;
      for(const b of pages.children)b.setAttribute('aria-pressed',String(Number(b.dataset.start)===start));
      list.start=start+1;
      list.replaceChildren(...selected.turns.slice(start,start+5).map((turn,index)=>{
        const row=document.createElement('li');
        const number=document.createElement('span');
        number.className='step-number';
        number.textContent=start+index+1;
        const body=document.createElement('div');
        const op=document.createElement('strong');
        op.textContent=operations[turn.operation]||turn.operation;
        const text=document.createElement('p');
        if(turn.reference){
          const ref=selected.references.find(r=>r.file===turn.reference);
          const [before,after]=turn.content.split('<Picture 1>');
          const link=document.createElement('button');
          link.className='picture-link';
          link.textContent='<Picture 1>';
          link.title='View reference for turn '+number.textContent;
          link.onclick=()=>showReference(ref);
          text.append(before,link,after);
        } else text.textContent=turn.content;
        body.append(op,text);
        row.append(number,body);
        return row;
      }));
      $('#chain-status').textContent=selected.name+', turns '+(start+1)+' through '+(start+5)+' of '+n;
    }

    function selectChain(entry,updateAddress=true) {
      selected=entry;
      for(const b of options.children)b.setAttribute('aria-pressed',String(b.dataset.id===entry.id));
      $('#chain-title').textContent=entry.name;
      $('#chain-id').textContent='#'+entry.id;
      $('#chain-format').textContent=entry.duration+' s · 1080p · 24 fps · Stereo';
      clip.pause();
      clip.poster=asset(entry,'poster.jpg');
      clip.setAttribute('aria-label',entry.description);
      if(updateAddress || clip.getAttribute('src'))clip.src=asset(entry,'source.mp4');
      const refs=$('#chain-refs');
      refs.hidden=!entry.references.length;
      refs.replaceChildren(...entry.references.map(ref=>{
        const b=document.createElement('button');
        b.type='button';
        b.title='Enlarge '+ref.alt.toLowerCase();
        const img=new Image();
        img.loading='lazy';
        img.alt=ref.alt;
        img.src=asset(entry,ref.file);
        const caption=document.createElement('span');
        caption.textContent='Reference · '+turnsLabel(ref);
        b.append(img,caption);
        b.onclick=()=>showReference(ref);
        return b;
      }));
      const exampleIndex=cases.normal.findIndex(c=>c.bench==='MTVEdit-Bench' && c.id===entry.id);
      outputLink.hidden=exampleIndex<0;
      if(exampleIndex>=0){
        outputLink.href='?case='+caseKey(cases.normal[exampleIndex])+'#examples';
        outputLink.onclick=e=>{
          if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
          e.preventDefault();
          clip.pause();
          setSequence(false);
          state.split=state.grid=false;
          state.mode='normal';
          state.turn=entry.turns.length;
          // Let the hash navigation below scroll from the chain to the comparison.
          choose(exampleIndex,{keepAnchor:true});
          location.hash='examples';
        };
      }
      drawTurns(0);
      if(updateAddress && /^https?:$/.test(location.protocol)){
        const url=new URL(location.href);
        url.searchParams.set('chain',entry.id);
        url.hash='chains';
        history.replaceState(null,'',url);
      }
    }

    options.replaceChildren(...chains.map(entry=>{
      const button=document.createElement('button');
      button.dataset.id=entry.id;
      button.title=entry.name+' · '+entry.turns.length+' turns';
      const img=new Image();
      img.loading='lazy';
      img.alt='';
      img.src=asset(entry,'thumb.jpg');
      button.append(img,entry.label);
      button.onclick=()=>selectChain(entry);
      return button;
    }));
    for(const b of pages.children)b.onclick=()=>drawTurns(Number(b.dataset.start));
    for(const a of $$('a[data-chain]'))a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      selectChain(chains.find(c=>c.id===a.dataset.chain));
      $('#chains').scrollIntoView({block:'start'});
    };
    selectChain(chains.find(c=>c.id===initial.get('chain'))||chains[0],false);
    // Keep the extra 1080p source off the initial comparison's network path.
    new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)clip.pause();
      else if(!clip.getAttribute('src'))clip.src=asset(selected,'source.mp4');
    }).observe(clip);
  }
  setupChains(window.MTV_CHAINS);
})();
