(() => {
  'use strict';
  const floors = window.VAPS_FLOORS;
  const $ = id => document.getElementById(id);
  const overview=$('overview'), detail=$('detail'), building=$('building'), buildingFrame=$('building-frame');
  const visited=new Set();
  let split=false, current=null, activePoint=0, returnFocus=null;

  const button=(cls,label,handler)=>{
    const item=document.createElement('button');
    item.type='button';item.className=cls;item.textContent=label;
    item.addEventListener('click',handler);return item;
  };
  const el=(tag,cls,txt)=>{
    const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;
  };
  // The six bands are calculated against the approved whole-building art.
  // Starting at the roof, the split points correspond to the floor slabs.
  const cuts=[0,.210,.338,.460,.586,.740,1];

  [...floors].reverse().forEach((floor,i)=>{
    const start=cuts[i], end=cuts[i+1], part=end-start;
    const b=button('band','',()=>openFloor(floor.id,b));
    b.dataset.floor=floor.id;
    b.setAttribute('aria-label','Khám phá tầng '+floor.id+': '+floor.title);
    b.style.setProperty('--top',(start*100)+'%');
    b.style.setProperty('--part',part);
    b.style.setProperty('--position', (start/(1-part)*100)+'%');
    b.style.setProperty('--offset',i-2.5);
    b.append(el('span','band-number','T'+floor.id));
    building.append(b);

    const nav=button('floor-link','',()=>openFloor(floor.id,nav));
    nav.dataset.floor=floor.id;
    nav.setAttribute('aria-label','Tầng '+floor.id+': '+floor.title);
    const num=el('span','floor-number','T'+floor.id);
    const copy=el('span','floor-link-text');
    copy.append(el('strong','',floor.title),el('small','',floor.short));
    nav.append(num,copy,el('span','floor-arrow','→'));
    for (const ev of ['mouseenter','focus'])nav.addEventListener(ev,()=>b.classList.add('is-highlighted'));
    for (const ev of ['mouseleave','blur'])nav.addEventListener(ev,()=>b.classList.remove('is-highlighted'));
    $('floor-nav').append(nav);
  });

  function setSplit(value){
    split=value;
    buildingFrame.classList.toggle('is-split',split);
    $('split-toggle').setAttribute('aria-pressed',String(split));
    $('split-label').textContent=split?'Ghép tòa nhà':'Tách các tầng';
    $('building-status').textContent=split?'Sáu tầng, sáu không gian':'Toàn cảnh VAPs';
    $('building-hint').textContent=split?'Chọn một tầng để mở không gian bên trong.':'Chạm vào một tầng hoặc chọn trong danh sách để đi vào bên trong.';
  }
  $('split-toggle').addEventListener('click',()=>setSplit(!split));

  function updateProgress(){
    $('visit-count').textContent=visited.size+'/6 tầng đã khám phá';
    $('progress').setAttribute('aria-valuenow',visited.size);
    $('progress').firstElementChild.style.width=(visited.size/6*100)+'%';
    for(const b of $('floor-nav').children){
      const done=visited.has(Number(b.dataset.floor));
      b.classList.toggle('visited',done);
      b.querySelector('.floor-arrow').textContent=done?'✓':'→';
      const floor=floors.find(f=>f.id===Number(b.dataset.floor));
      b.setAttribute('aria-label','Tầng '+floor.id+': '+floor.title+(done?', đã khám phá':''));
    }
    $('completion').hidden=visited.size!==6;
  }

  function showPoint(index){
    if(!current)return;
    activePoint=index;
    const point=current.points[index];
    for(const container of [$('hotspots'),$('point-list')]){
      [...container.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    }
    const content=$('point-content');
    content.replaceChildren(el('h3','',point.title),el('p','',point.text));
    if(point.media && point.media.src){
      if(point.media.type==='video'){
        const v=el('video');v.src=point.media.src;v.controls=true;v.preload='metadata';v.playsInline=true;content.append(v);
      }else if(point.media.type==='image'){
        const img=el('img');img.src=point.media.src;img.alt=point.media.alt||point.title;content.append(img);
      }
    }
    reportHeight();
  }

  function openFloor(id,source){
    const next=floors.find(f=>f.id===id);if(!next)return;
    if(source && !overview.hidden)returnFocus=source;
    current=next;visited.add(id);updateProgress();
    $('detail-kicker').textContent='Tầng '+id;
    $('detail-title').textContent=next.title;
    $('detail-counter').textContent=visited.size+'/6 đã khám phá';
    $('room-intro').textContent=next.intro;
    const img=$('room-image');img.width=next.width;img.height=next.height;img.src=next.image;img.alt=next.alt;
    $('room-image-wrap').style.setProperty('--ratio',next.width+'/'+next.height);
    $('hotspots').replaceChildren();$('point-list').replaceChildren();
    next.points.forEach((point,i)=>{
      const pin=button('hotspot',String(i+1),()=>showPoint(i));
      pin.style.setProperty('--x',point.x+'%');pin.style.setProperty('--y',point.y+'%');
      pin.setAttribute('aria-label',point.title);pin.title=point.title;
      $('hotspots').append(pin);
      const option=button('point-button','',()=>showPoint(i));
      option.append(el('span','point-number',String(i+1)),el('span','',point.title));
      $('point-list').append(option);
    });
    $('floor-tabs').replaceChildren();
    floors.forEach(f=>{
      const tab=button('floor-tab','T'+f.id,()=>openFloor(f.id));
      tab.setAttribute('aria-label','Tầng '+f.id+': '+f.title);
      if(f.id===id)tab.setAttribute('aria-current','true');
      $('floor-tabs').append(tab);
    });
    $('prev-floor').disabled=id===1;
    $('next-floor').textContent=id===6?'Về tòa nhà':'Tầng tiếp theo →';
    overview.hidden=true;detail.hidden=false;
    showPoint(0);
    $('detail-title').focus({preventScroll:true});
    const top=detail.getBoundingClientRect().top;
    if(top<0 || top>window.innerHeight-120)detail.scrollIntoView({block:'start',behavior:'auto'});
    reportHeight();
  }

  function closeFloor(){
    if(!current)return;
    current=null;detail.hidden=true;overview.hidden=false;
    // Keep the floors opened, allowing continued exploration from the model.
    setSplit(true);
    $('point-content').replaceChildren();
    if(returnFocus&&returnFocus.isConnected)returnFocus.focus({preventScroll:true});
    else $('split-toggle').focus({preventScroll:true});
    const top=overview.getBoundingClientRect().top;
    if(top<0 || top>window.innerHeight-120)overview.scrollIntoView({block:'start',behavior:'auto'});
    reportHeight();
  }
  $('go-back').addEventListener('click',closeFloor);
  $('prev-floor').addEventListener('click',()=>{if(current&&current.id>1)openFloor(current.id-1)});
  $('next-floor').addEventListener('click',()=>{if(current)current.id<6?openFloor(current.id+1):closeFloor()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current)closeFloor()});
  $('room-image').addEventListener('load',reportHeight);

  // Optional same-origin iframe auto-resizing. The parent must verify source + origin.
  function reportHeight(){
    if(window.parent!==window){
      const height=Math.ceil(document.querySelector('.vaps').getBoundingClientRect().height);
      window.parent.postMessage({type:'vaps:resize',height},location.origin==='null'?'*':location.origin);
    }
  }
  if('ResizeObserver' in window)new ResizeObserver(reportHeight).observe(document.querySelector('.vaps'));
  window.addEventListener('load',reportHeight);
  setSplit(false);updateProgress();
})();
