(() => {
'use strict';
const $=(sel,p=document)=>p.querySelector(sel), list=(sel,p=document)=>[...p.querySelectorAll(sel)];
const root=document.documentElement, url=()=>new URL(location.href);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const conserve=()=>motion.matches||navigator.connection?.saveData;
let zh=url().searchParams.get('lang')==='zh';
const t=(en,cn)=>zh?cn:en;
const icon=key=>'<svg aria-hidden="true"><use href="#i-'+key+'"/></svg>';
const strong=s=>s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const labels=list('[data-zh]').map(el=>[el,el.innerHTML]);
const nav=$('#nav'),lang=$('#lang'),menu=$('#menu'),robot=$('#phoebe'),pause=$('#motion');
const cases=portfolio.map(p=>p.id);
const marks={
 trip:'<circle cx="20" cy="20" r="19" fill="#2466f6"/><path fill="white" d="M9 11h21v5h-8v14h-5.5V16H9Z"/><circle cx="28" cy="27.5" r="3.2" fill="#ffcf33"/>',
 shop:['#36d4dc','#fb335e','#141521'].map((s,i)=>'<path transform="translate('+[-1.5,1.5,0][i]+' '+[-1.5,1.5,0][i]+')" fill="'+s+'" d="M21 4h5.4q.9 7.5 8.5 8.4v5.7a16 16 0 0 1-8.5-2.8V26a10.2 10.2 0 1 1-10.9-10.2V22A4.25 4.25 0 1 0 21 26Z"/>').join(''),
 netease:'<rect x="1" y="1" width="38" height="38" rx="12" fill="#e73536"/><path d="M25 9C16 8 8 17 10 25c2 10 17 9 21-3 3-11-11-12-15-2-3 9 8 7 9 1 1-4-4-4-5 0" fill="none" stroke="white" stroke-width="2.8" stroke-linecap="round"/>',
 rallypoint:'<circle cx="20" cy="20" r="19" fill="#154936"/><circle cx="20" cy="20" r="13" fill="#d4fa75"/><g fill="none" stroke="#154936" stroke-width="2.35"><path d="M6 22Q23 24 20 6M34 18Q17 15 20 34"/></g>',
 omnibank:'<rect x="1" y="1" width="38" height="38" rx="12" fill="#192740"/><path fill="#ffd28e" d="m8 21 6-4v13H8zm9-6 6-4v19h-6zm9-5 6-4v24h-6z"/>'
};
const badge=key=>'<svg class="badge" viewBox="0 0 40 40" aria-hidden="true">'+marks[key]+'</svg>';
const navLink=p=>'<a href="#'+p.id+'">'+badge(p.id)+t(...p.title)+'</a>';
const drop=(label,id,items)=>'<div class="drop"><a href="#'+id+'">'+label+'</a><div class="quick">'+items.map(navLink).join('')+'</div></div>';

const dialog=$('#studio'),viewer=$('#viewer');
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const ic=window.drawIcon;
let demos=[],watcher,expanded=null,manualPause=conserve(),decorVisible=true,assistant;
function navState(on){
  menu.setAttribute('aria-expanded',String(on));
  menu.innerHTML=icon(on?'close':'menu');
  menu.setAttribute('aria-label',on?t('Close menu','关闭菜单'):t('Menu','菜单'));
  nav.classList.toggle('opened',on);
}

function updateRobot(){
 const visible=decorVisible&&!dialog.open&&!document.hidden;
 if(!assistant)assistant=window.startPhoebe(robot);
 assistant.state(visible,!manualPause,t);
 pause.innerHTML=icon(manualPause?'play':'pause');
 pause.title=t(manualPause?'Play animation':'Pause animation',manualPause?'播放动画':'暂停动画');
 pause.setAttribute('aria-label',pause.title);
}
pause.onclick=()=>{manualPause=!manualPause;updateRobot()};
function outcomes(metrics){
 if(!metrics)return '';
 return '<div class="case-lift"><span>'+t('After launch','上线后')+'</span>'+
   metrics.map(([name,delta,en,cn])=>'<span title="'+t(en,cn)+'" aria-label="'+name+' '+t(en,cn)+' +'+delta+'">'+name+' <b>+'+delta+'</b></span>').join('')+'</div>';
}
function workHTML(p){
  const meta=t(...p.company);
  const title=t(...p.title);
  return '<article id="'+p.id+'" class="case" style="--accent:'+p.color+'">'+
   '<div class="brand"><h3>'+badge(p.id)+title+'</h3><span>'+ (title!==meta?meta+' · ':'')+t(...p.role)+'</span><time>'+t(...p.period)+'</time></div>'+
   '<div class="spread"><div class="screen"></div>'+
   '<div class="story"><h4>'+t(...p.headline)+'</h4><p class="summary">'+t(...p.summary)+'</p>'+
   p.parts.map(([en,cn,copy,body],i)=>'<section class="part" id="'+p.id+'-'+(i+1)+'">'+
    '<h5><button class="cue" data-ch="'+i+'" aria-label="'+t('Show demo for ','查看演示 ')+t(en,cn)+'">'+
      '<span class="stamp">'+icon('play')+'</span><span>'+t(en,cn)+'</span></button></h5>'+
      '<p>'+strong(t(copy,body))+'</p>'+outcomes(p.lifts?.[i])+'</section>').join('')+'</div></div></article>';
}
function start(owner){
 for(const other of demos)if(other!==owner&&other.running)other.stop();
}
function autoplay(){
 if(document.hidden||expanded)return;
 for(const d of demos){
  if(d.running&&d.ratio<.06)d.stop();
 }
 if(demos.some(d=>d.running))return;
 const focus=demos.filter(d=>d.allowed&&d.ratio>=.57).sort((a,b)=>b.ratio-a.ratio)[0];
 if(focus)focus.startUp();
}
function expand(d){
 if(expanded)return;
 expanded=d;
 d.host.style.height=d.el.offsetHeight+'px';
 $('#demo-name').textContent=d.label;
 viewer.append(d.el);
 dialog.showModal();
 d.fit();
 updateRobot();
 $('#close').focus({preventScroll:true});
}
function restore(){
 if(!expanded)return;
 const d=expanded;
 d.host.append(d.el);d.host.style.height='';
 expanded=null;
 d.fit();updateRobot();
 d.el.querySelector('.pilot-expand').focus({preventScroll:true});
 autoplay();
}
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('close',restore);
dialog.addEventListener('click',e=>{
 const b=dialog.getBoundingClientRect();
 if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close();
});
function build(){
 const saved=demos.map(p=>p.snapshot());
 watcher?.disconnect();demos.forEach(d=>d.destroy());
 root.lang=zh?'zh-CN':'en';
 document.title=t('Tszching(Phoebe) Wang · AI Product Manager','王芷晴 Phoebe Wang · AI 产品经理作品集');
 $('h1').setAttribute('aria-label',t('Tszching(Phoebe) Wang','王芷晴 Phoebe Wang'));
 labels.forEach(([el,orig])=>el.innerHTML=zh?el.dataset.zh:orig);
 lang.setAttribute('aria-label',t('切换到中文','Switch to English'));
 $('#close').setAttribute('aria-label',t('Close','关闭'));
 $('#shortcuts').setAttribute('aria-label',t('Work index','作品目录'));
 nav.setAttribute('aria-label',t('Navigation','导航'));
 nav.innerHTML=drop(t('Internships','实习'),'internships',portfolio.slice(0,3))+drop(t('Projects','项目'),'projects',portfolio.slice(3))+'<a href="#about">'+t('About','关于我')+'</a><a href="#contact">'+t('Contact','联系')+'</a>';
 navState(false);
 $('#shortcuts').innerHTML=portfolio.map(navLink).join('');
 $('#internships .cases').innerHTML=portfolio.slice(0,3).map(workHTML).join('');
 $('#projects .cases').innerHTML=portfolio.slice(3).map(workHTML).join('');
 demos=portfolio.map((p,i)=>window.mountProduct($('#'+p.id+' .screen'),p,{t,ic,esc,badge,icon,conserve,expand,start},saved[i]));
 if('IntersectionObserver' in window){
   watcher=new IntersectionObserver(entries=>{
     for(const e of entries){
       if(e.target===robot){decorVisible=e.isIntersecting;updateRobot();continue}
       const d=demos.find(item=>item.host===e.target);
       if(d)d.ratio=e.intersectionRatio;
     }
     autoplay();
   },{threshold:[0,.055,.35,.57,.76,.9,1]});
   [robot,...demos.map(d=>d.host)].forEach(el=>watcher.observe(el));
 }
 updateRobot();
}
menu.onclick=e=>{e.stopPropagation();navState(!nav.classList.contains('opened'))};
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu'))navState(false);
 const a=e.target.closest('a[href^="#"]');
 if(a?.closest('#nav'))a.blur();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('opened')){navState(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))navState(false)});
lang.onclick=()=>{
 const anchor=list('.part,.case,.about,#contact,.sectitle').filter(el=>el.getBoundingClientRect().top<=innerHeight*.42).pop();
 const y=anchor?.getBoundingClientRect().top;
 const id=anchor?.id||anchor?.parentElement.id;
 const u=url();zh=!zh;
 if(zh)u.searchParams.set('lang','zh');else u.searchParams.delete('lang');
 history.replaceState(null,'',u);
 $('#feedback').textContent='';
 build();
 if(id){const a=document.getElementById(id);if(a)window.scrollBy({top:a.getBoundingClientRect().top-y,behavior:'instant'})}
};
$('#copy').onclick=async()=>{
 const feedback=$('#feedback'),address=$('.social').href;
 try{await navigator.clipboard.writeText(address);feedback.textContent=t('LinkedIn URL copied','已复制 LinkedIn 链接')}
 catch{const el=document.createElement('input');el.readOnly=true;el.value=address;el.setAttribute('aria-label','LinkedIn URL');feedback.replaceChildren(el);el.select()}
};
motion.addEventListener?.('change',()=>{
 manualPause=conserve();updateRobot();
 if(conserve())for(const d of demos){d.stop();d.allowed=false}
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)demos.forEach(d=>d.stop());
 else if(expanded?.allowed)expanded.startUp();
 else autoplay();
 updateRobot();
});
function direct(instant){
 const u=url();let name=u.hash.slice(1).replace(/^project\//,'');
 if(!name||name==='internships')name=u.searchParams.get('work')||name;
 if(name==='chatbi')name='netease';
 if(name==='off-orbit'||name==='journey')name='about';
 if(name==='intro')name='top';
 if(name==='cinema')name='trip';
 if(!name)return;
 const match=/^([a-z]+)-(\d)$/.exec(name);
 if(match&&cases.includes(match[1])){
   const n=Number(match[2])-1,i=cases.indexOf(match[1]);
   if(n<0||!portfolio[i].parts[n])return;
   name=match[1];if(demos[i].chapter!==n)demos[i].jump(n,!conserve());
 }
 if(!['top','internships','projects','about','contact',...cases].includes(name))return;
 document.getElementById(name)?.scrollIntoView({block:'start',behavior:instant||motion.matches?'instant':'smooth'});
}
build();direct(true);
let touched=false;
for(const ev of ['keydown','wheel','touchstart','pointerdown'])addEventListener(ev,()=>{touched=true},{once:true,passive:true});
document.fonts?.ready.then(()=>{if(!touched)direct(true)});
addEventListener('load',()=>{if(!touched&&location.hash)requestAnimationFrame(()=>{if(!touched)direct(true)})},{once:true});
addEventListener('hashchange',()=>{
 if(['#chatbi','#off-orbit','#intro','#cinema'].includes(location.hash)||location.hash.startsWith('#project/')||/-\d$/.test(location.hash))direct(false);
});
})();
