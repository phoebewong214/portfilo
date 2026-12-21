(() => {
'use strict';
// Only change the affected nodes. Unchanged fields, thumbnails and controls
// retain focus, layout, browser state and any running CSS transitions.
function identity(node){
 if(node.nodeType!==1)return node.nodeType;
 const key=node.getAttribute('data-key')||node.getAttribute('data-do')||'';
 return node.localName+'#'+key;
}
function patch(node,model){
 if(node.nodeType!==1){if(node.nodeValue!==model.nodeValue)node.nodeValue=model.nodeValue;return}
 if(node.isEqualNode(model)){
   if(node.localName==='input'&&node.value!==model.value)node.value=model.value;
   return;
 }
 for(const a of [...node.attributes])if(!model.hasAttribute(a.name))node.removeAttribute(a.name);
 for(const a of model.attributes)if(a.value!==node.getAttribute(a.name))node.setAttribute(a.name,a.value);
 if(node.localName==='input'&&node.value!==model.value)node.value=model.value;
 let at=node.firstChild;
 for(const next of [...model.childNodes]){
   const key=identity(next);
   let found=at;
   while(found&&identity(found)!==key)found=found.nextSibling;
   if(found){
     if(found!==at)node.insertBefore(found,at);
     patch(found,next);
     at=found.nextSibling;
   }else node.insertBefore(next,at);
 }
 while(at){const next=at.nextSibling;at.remove();at=next}
}
const clamp=n=>Math.max(0,Math.min(n,1));
const smooth=n=>n*n*n*(10+n*(-15+6*n));
const pointer='<div class="demo-pointer" aria-hidden="true"><i></i><svg viewBox="0 0 32 36"><path d="M3.2 2.8Q2.9.5 5.1 1.7L29 19.4Q30.6 21 28 21.4L17.7 22.2 12.2 32Q11 34 10.3 31.6Z" fill="#151925" stroke="white" stroke-width="2.2" stroke-linejoin="round"/></svg></div>';
window.mountProduct=(host,p,kit,old)=>{
 const {t,ic,esc,badge,icon,expand,start,conserve}=kit;
 const product=window.products[p.id]({t,ic,esc});
 const chapters=product.plan;
 const history=[];
 const caseLinks=[...host.closest('.case').querySelectorAll('.cue')];
 const label=t(...p.title);
 const timeline=chapters.flatMap((steps,ch)=>steps.map((a,idx)=>({...a,ch,idx})));
 const btn=(cl,title,svg)=>'<button type="button" class="pilot-'+cl+'" title="'+title+'" aria-label="'+title+'">'+svg+'</button>';
 const lab=document.createElement('div');
 lab.className='lab';lab.style.setProperty('--accent',p.color);
 lab.setAttribute('role','group');lab.setAttribute('aria-label',label+' '+t('interactive prototype','交互原型'));
 lab.innerHTML='<div class="lab-window"><div class="lab-stage">'+
  '<div class="lab-tabs" role="group" aria-label="'+t('Product workflows','产品流程')+'">'+badge(p.id)+
   product.titles.map((s,i)=>'<button type="button" data-chapter="'+i+'">'+esc(s)+'</button>').join('')+'</div>'+
   '<div class="product-view"></div>'+pointer+'</div></div>'+
  '<div class="pilot">'+btn('play',t('Start demo','开始演示'),icon('play'))+
  '<div class="pilot-label"><span class="pilot-mode"></span><span class="pilot-note"></span></div>'+
  '<div class="pilot-actions">'+btn('prev',t('Previous step','上一步'),ic('left',19))+btn('next',t('Next step','下一步'),ic('right',19))+
   btn('expand',t('Enlarge demo','放大演示'),ic('expand',18))+'</div></div>';
 host.append(lab);
 const q=s=>lab.querySelector(s);
 const win=q('.lab-window'),stage=q('.lab-stage'),tablist=[...lab.querySelectorAll('[data-chapter]')];
 const scene=q('.product-view'),cursor=q('.demo-pointer'),play=q('.pilot-play'),note=q('.pilot-note'),mode=q('.pilot-mode');
 const state={id:p.id,label,host,el:lab,ratio:0,allowed:old?.allowed??!conserve(),running:false};
 let ch=0,model,done=0,custom=false,finished=false,frame=0,stamp=0,cycle=null,synthetic=false;
 let scale=1,width=620,height=484,x=220,y=143;
 const index=()=>timeline.findIndex(s=>s.ch===ch)+done;
 function place(){
   cursor.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
 }
 function fit(){
   const w=win.getBoundingClientRect().width||lab.clientWidth||620;
   const compact=w<494;
   const prev=width;
   width=compact?380:620;height=(compact?444:428)+56;
   scale=w/width;
   stage.classList.toggle('compact',compact);
   stage.style.width=width+'px';
   stage.style.height=height+'px';
   stage.style.transform='scale('+scale+')';
   win.style.height=(scale*height).toFixed(2)+'px';
   if(prev!==width){x*=width/prev;y=Math.min(y,height-10)}
   if(cycle)cycle.dirty=true;
   place();
 }
 function paint(){
   const temp=document.createElement('div');
   temp.className='product-view';
   temp.innerHTML=product.view(model);
   patch(scene,temp);
   tablist.forEach((button,i)=>{
     button.setAttribute('aria-pressed',String(i===ch));
     caseLinks[i].classList.toggle('playing',ch===i);
     caseLinks[i].setAttribute('aria-current',String(i===ch));
   });
   state.chapter=ch;state.done=done;
 }
 function status(msg){
   const live=state.running,seq=chapters[ch];
   const title=live?t('Pause demo','暂停演示'):custom?t('Replay this workflow','重播当前流程'):finished?t('Replay demo','重新演示'):t('Play demo','播放演示');
   const symbol=live?'pause':(finished||custom)?'restart':'play';
   if(play.dataset.icon!==symbol){
     play.innerHTML=symbol==='restart'?ic('refresh',19):icon(symbol);
     play.dataset.icon=symbol;
   }
   play.title=title;play.setAttribute('aria-label',title);
   lab.classList.toggle('is-guided',live);
   lab.classList.toggle('has-control',custom);
   lab.classList.toggle('is-held',!live&&!custom&&!finished);
   q('.pilot-prev').disabled=!history.length&&index()===0&&!custom;
   q('.pilot-next').disabled=finished;
   mode.textContent=custom?t('Your turn','自由操作'):finished?t('Demo complete','演示完成'):
    (live?t('Guided demo','自动演示'):t('Demo paused','演示暂停'))+' · '+product.titles[ch]+'  '+Math.min(done+1,seq.length)+' / '+seq.length;
   note.textContent=custom?t('Explore the controls or replay this workflow.','试试其他操作，或重新播放当前流程。'):
    finished?t('Try it yourself or choose another tab.','可以直接操作，也可以切换其他功能。'):
    msg||cycle?.action.note||seq[Math.min(done,seq.length-1)].note;
 }
 function clearFx(){
   q('[data-target]')?.removeAttribute('data-target');
   cursor.classList.remove('pulse','typing');
   cycle=null;
 }
 function stop(){
   state.running=false;
   cancelAnimationFrame(frame);frame=0;stamp=0;status();
 }
 function startUp(){
   if(state.running)return;
   state.allowed=true;
   start(state);
   state.running=true;stamp=0;status();
   frame=requestAnimationFrame(tick);
 }
 function rebuild(page,n){
   clearFx();
   history.length=0;custom=false;finished=false;ch=page;model=product.initial(ch);done=0;
   for(const action of chapters[ch].slice(0,n)){
     product.act(model,action.do,action.type);done++;
   }
   paint();status();
 }
 function jump(page,autoplay=true){
   stop();rebuild(page,0);state.allowed=autoplay;
   if(autoplay)startUp();
 }
 function take(){
   if(custom)return;
   state.allowed=false;stop();clearFx();custom=true;finished=false;status();
 }
 function targetFor(a){
   return a.tab?tablist[a.ch]:[...scene.querySelectorAll('[data-do]')].find(el=>el.dataset.do===a.do);
 }
 function aim(c){
   const r=c.target.getBoundingClientRect(),box=stage.getBoundingClientRect();
   const dx=(r.left-box.left+r.width*(c.action.type ? .12 : (r.width>125 ? .44 : .52)))/scale;
   const dy=(r.top-box.top+r.height*.52)/scale;
   c.toX=Math.min(width-10,Math.max(4,dx));c.toY=Math.min(height-8,Math.max(4,dy));
   c.dirty=false;
 }
 function prepare(){
   clearFx();
   if(done===chapters[ch].length&&ch===chapters.length-1){
     finished=true;state.allowed=false;stop();return;
   }
   const action=done===chapters[ch].length?
     {tab:true,ch:ch+1,note:t('Open ','进入')+product.titles[ch+1],wait:740}:chapters[ch][done];
   const target=targetFor(action);
   if(!target||target.disabled){take();return}
   const c=cycle={action,target,fromX:x,fromY:y,ms:0,hit:false,letters:0};
   aim(c);
   const dist=Math.hypot(c.toX-x,c.toY-y);
   c.flight=Math.min(950,430+dist*1.07);
   c.curve=Math.min(45,dist*.13)*(c.toX>x?1:-1);
   c.press=210+c.flight+180;
   c.text=Array.from(action.type||'');
   c.typingTime=c.text.length?Math.max(980,c.text.length*59):0;
   c.length=c.press+c.typingTime+(action.wait||(action.type?810:1410));
   status(action.note);
 }
 function fire(c){
   c.hit=true;
   c.target.removeAttribute('data-target');
   cursor.classList.add('pulse');
   if(c.action.tab){
     ch=c.action.ch;done=0;model=product.initial(ch);
     paint();status(chapters[ch][0].note);
   }else if(c.action.type){
     cursor.classList.add('typing');
     c.target.setAttribute('data-target','typing');
     c.target.value='';
   }else{
     synthetic=true;
     try{c.target.click()}finally{synthetic=false}
   }
 }
 function tick(time){
   if(!state.running)return;
   if(!cycle)prepare();
   if(!cycle)return;
   const c=cycle;
   c.ms+=stamp?Math.min(time-stamp,70):16;
   stamp=time;
   if(!c.hit){
     if(c.dirty||c.ms<230)aim(c);
     const fraction=clamp((c.ms-210)/c.flight),f=smooth(fraction),curve=4*f*(1-f)*c.curve;
     x=c.fromX+(c.toX-c.fromX)*f+.42*curve;
     y=c.fromY+(c.toY-c.fromY)*f-curve;
     place();
     if(fraction>.84&&!c.target.hasAttribute('data-target'))c.target.setAttribute('data-target','hover');
     if(c.ms>=c.press)fire(c);
   }
   if(c.hit&&c.text.length&&c.letters<c.text.length){
     const count=Math.floor(c.text.length*clamp((c.ms-c.press)/c.typingTime));
     if(count!==c.letters){
       c.letters=count;
       c.target.value=c.text.slice(0,count).join('');
       synthetic=true;
       try{c.target.dispatchEvent(new Event('input',{bubbles:true}))}finally{synthetic=false}
       if(count===c.text.length){
         done++;paint();cursor.classList.remove('typing');c.target.removeAttribute('data-target');
       }
     }
   }
   if(c.ms>=c.length)clearFx();
   if(state.running)frame=requestAnimationFrame(tick);
 }
 function move(dir){
   stop();state.allowed=false;
   if(custom&&dir<0&&history.length){
     model=history.pop();paint();status();return;
   }
   const n=Math.min(timeline.length, Math.max(0,index()+dir));
   if(n===0)rebuild(0,0);
   else{
     const a=timeline[n-1];
     rebuild(a.ch,a.idx+1);
     if(n===timeline.length)finished=true;
     status(a.note);
   }
 }
 scene.addEventListener('pointerdown',e=>{if(e.target.closest('[data-do]'))take()});
 scene.addEventListener('focusin',e=>{if(!synthetic&&e.target.closest('[data-do]'))take()});
 scene.addEventListener('input',e=>{
   const el=e.target;
   if(!el.hasAttribute('data-do'))return;
   if(!synthetic)take();
   product.act(model,el.dataset.do,el.value);
 });
 scene.addEventListener('click',e=>{
   const target=e.target.closest('button[data-do]');
   if(!target||target.disabled)return;
   if(!synthetic){
     take();
     history.push(JSON.parse(JSON.stringify(model)));
     if(history.length>40)history.shift();
   }
   product.act(model,target.dataset.do);
   if(synthetic)done++;
   if(!conserve())target.animate?.([{scale:'.97'},{scale:'1'}],{duration:170,easing:'ease-out'});
   paint();
   if(!synthetic)status();
 });
 scene.addEventListener('keydown',e=>{
   if(e.key!=='Enter'||e.target.localName!=='input')return;
   if(e.isComposing)return;
   const step=chapters[ch].findIndex(a=>a.do===e.target.dataset.do&&a.type);
   if(step>=0&&chapters[ch][step+1])targetFor(chapters[ch][step+1])?.click();
 });
 tablist.forEach((button,i)=>button.onclick=()=>jump(i,!conserve()));
 caseLinks.forEach((button,i)=>button.onclick=()=>{
   jump(i,true);
   const r=lab.getBoundingClientRect();
   if(r.top<70||r.bottom>innerHeight-12)lab.scrollIntoView({block:'center',behavior:conserve()?'instant':'smooth'});
 });
 play.onclick=()=>{
   if(state.running){state.allowed=false;stop()}
   else if(custom||finished)jump(finished?0:ch);
   else startUp();
 };
 q('.pilot-prev').onclick=()=>move(-1);
 q('.pilot-next').onclick=()=>move(1);
 q('.pilot-expand').onclick=()=>expand(state);
 rebuild(old?.chapter||0,old?.done||0);
 if(old?.finished){finished=true;status()}
 x=width*.48;y=height*.45;fit();
 const measure=window.ResizeObserver?new ResizeObserver(fit):null;
 if(measure)measure.observe(win);else window.addEventListener('resize',fit);
 Object.assign(state,{jump,fit,stop,startUp,snapshot:()=>({chapter:ch,done,finished,allowed:state.allowed}),
   destroy(){stop();measure?.disconnect();window.removeEventListener('resize',fit)}});
 return state;
};
})();
