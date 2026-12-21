/* Mini Phoebe · Flow. The five poses share a 540-unit drawing space. */
(()=>{
'use strict'
function makeStage(c,photos){
const {sin,cos,PI,abs,min,max,atan2,hypot,sqrt}=Math, tau=2*PI
const ink='#0b1028', navy='#222d53', denim='#a5c0df', blue='#314dcc', white='#fffefa', skin='#ffbe99'
const mix=(a,b,k)=>a+(b-a)*k, clamp=(x,a=0,b=1)=>max(a,min(b,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x))
const stage=(x,y,a,s,f,sy=s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy);f();c.restore()}
function paint(col,edge,w=1){if(col){c.fillStyle=col;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}}
function path(d,col,edge,w=1){const p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}}
function line(a,b,x,y,col,w){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);paint(null,col,w)}
function oval(x,y,w,h,col,edge,l=1,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,tau);paint(col,edge,l)}
function box(x,y,w,h,r,col,edge,l=1){c.beginPath();c.roundRect(x,y,w,h,r);paint(col,edge,l)}
function word(txt,x,y,size,color=ink,weight='600'){c.font=weight+' '+size+'px Arial,sans-serif';c.fillStyle=color;c.fillText(txt,x,y)}
function glint(x,y,r,col){stage(x,y,0,r,()=>path('M0 -1 Q.08 -.1 .84 0 Q.08 .1 0 1 Q-.08 .1 -.84 0 Q-.08 -.1 0 -1Z',col))}
function shadow(x,y,r,k=1){c.save();c.globalAlpha*=k;stage(x,y,0,1,()=>{let gr=c.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'#122a7740');gr.addColorStop(1,'#162b7100');oval(0,0,r,r,gr)},.093);c.restore()}
const hairCut='M-10 -10H650V610H509L476 550L461 536L418 449Q406 415 365 407L361 397Q327 403 326 399L325 409Q279 416 253 462L219 511L199 517L176 598L0 610Z'
function head(wink,tilt,talk){
stage(0,-215,tilt,1,()=>{c.translate(-340,-392)
 path("M157 491Q140 571 185 593Q238 614 259 521L267 461L199 413Z","#0a0a10",ink,6);path("M181 588Q205 562 201 531Q223 502 232 479Q234 554 181 588","#202028");path('M410 432 Q494 509 511 555 C493 583 448 588 421 565 Q444 566 432 502Q422 463 396 438Z','#0a0a10',ink,6)
 path('M434 484 Q484 543 501 545 Q488 562 448 570 Q476 549 434 484Z','#202027')
 c.clip(new Path2D(hairCut));c.drawImage(photos[0],0,0,640,605);if(wink>0){c.save();c.globalAlpha*=wink;c.drawImage(photos[1],0,0,640,605);c.restore()}
 if(talk>.07&&!wink){stage(350,351,-.157,1,()=>{const w=18+6*talk;path("M"+(-w)+" -1 Q0 4 "+w+" -2 Q1 "+(6+21*talk)+" "+(-w)+" -1Z","#842338");if(talk>.46)path("M-13 1Q0 3 13 0Q0 9 -13 1Z","#fff6eb")})}
},1)
}
function body(){
 path('M-93 -128 Q-81 -186 -19 -198L-17 -222H23L29 -199Q79 -191 93 -131L92 -79C123 -31 85 -34 96 7Q79 2 56 9Q-36 44 -92 11Q-113 -15 -96 -50Z',navy,ink,8)
 path('M-83 2C-10 28 42 -23 87 -4L92 13C40 0 -6 46 -87 18Z',white,ink,6)
 path('M-81 -133Q-69 -64 32 -69Q9 -52 -37 -53Q-23 -35 30 -45Q71 -53 96 -36Q93 -16 79 -13Q60 -20 5 -7Q-40 10 -86 -11Z','#111934')
 path('M-77 -15Q-34 2 18 -16Q70 -34 89 -19L88 -3Q45 -13 7 2Q-29 14 -83 4Z','#2a355c',ink,4)
 {path('M-26 -227L-24 -203Q-24 -194 -40 -192Q-30 -167 8 -168Q41 -168 43 -194L27 -201L28 -230Z',skin,ink,6)
 path('M-44 -196Q-2 -158 41 -199L52 -193Q19 -141 -57 -187Z','#283762',ink,5)
 }
}
function shoe(x,y,angle,side=1){
 stage(x,y,angle,side,()=>{
 path('M-57 -9Q-27 -51 22 -35Q39 -33 70 1Q85 9 83 33Q70 47 -56 38Q-67 34 -57 -9Z',white,ink,8)
 path('M-54 -6Q-45 -18 -10 -29Q21 -37 51 -15Q14 -19 9 18L-54 14Z','#2552be',ink,5)
 path('M-43 -4L-3 -21L12 -15L-31 9Z','#91c4ff')
 path('M-59 10Q24 25 81 12L81 34Q20 44 -56 35Z','#f7fbff',ink,5)
 path('M-48 17Q-23 21 13 22L10 33H-49Z','#ced9ed')
 },1)
}
function leg(start,knee,ankle,angle,side){
 const [x,y]=start,[j,k]=knee,[u,v]=ankle
 // A single continuous silhouette around a hip, kneecap and ankle.
 function pt(X,Y,angle,shift,along=0){return [X+cos(angle)*shift-sin(angle)*along,Y+sin(angle)*shift+cos(angle)*along]}
 const a=atan2(x-j,k-y), b=atan2(j-u,v-k), mid=(a+b)/2
 const S=(w,l=0)=>pt(x,y,a,w,l), K=(w,l=0)=>pt(j,k,mid,w,l), F=(w,l=0)=>pt(u,v,b,w,l)
 const d='M'+S(-46,-12)+'Q'+S(-53,54)+' '+K(-49)+'C'+K(-58,37)+' '+F(-87,-54)+' '+F(-58,5)+'Q'+F(0,-23)+' '+F(56,6)+'C'+F(74,-59)+' '+K(44,47)+' '+K(48)+'Q'+S(53,54)+' '+S(46,-12)+'Z'
 path(d,denim,ink,8)
 c.save();c.clip(new Path2D(d))
 path('M'+S(-58,6)+'Q'+K(-24,7)+' '+F(-70,7)+'L'+F(-78,11)+'L'+S(-77,6)+'M'+K(-44,38)+'Q'+K(12,13)+' '+K(41,-56)+'Q'+K(31,18)+' '+K(-44,38)+'M'+F(-66,-2)+'Q'+F(16,-78)+' '+F(63,-29)+'L'+F(86,23)+'L'+F(-58,8),'#58769e')
 path('M'+S(-23,20)+'Q'+K(-35,10)+' '+F(-39,-13),null,'#4d6689',3)
 path('M'+S(-33,13)+'Q'+K(-55,10)+' '+F(-49,-19),null,'#d6e6fa',5)
 c.restore()
 path('M'+F(-57,4)+'Q'+F(0,-33)+' '+F(55,5),null,ink,5)
 shoe(u,v,angle,side)
}
function drawActor(p){
 const {x,y,z,lean=0,tilt=0,wink,legs,arms,talk=0}=p
 stage(x,y,0,z,()=>{
 stage(0,0,lean,1,()=>{head(wink,tilt,talk)})
 const drawLeg=i=>leg([i?46:-46,0],...legs[i])
 if(p.legTop===1){drawLeg(0);drawLeg(1)}else {drawLeg(1);drawLeg(0)}
 stage(0,0,lean,1,()=>{
 if(p.far)tailoredArm(1,...arms[1])
 body()
 // The face stays in front of the neckline without concealing the sleeves.
 c.save();c.clip(new Path2D('M-156 -365L151 -365L112 -241Q85 -197 -70 -201L-155 -270Z'));head(wink,tilt,talk);c.restore()
 if(p.beforeArms)p.beforeArms()
 if(!p.far)tailoredArm(1,...arms[1])
 tailoredArm(-1,...arms[0])
 if(p.afterArms)p.afterArms()
 })
 },z)
}
// Cupped hands and keytops use the same perspective in desk coordinates.
const cadence=[
 [0.10,0,0],[.33,1,1],[.55,0,1],[.74,1,0],[1.01,0,0],
 [1.45,1,1],[1.64,0,1],[1.86,1,0],[2.04,0,0],[2.29,1,0],
 [2.72,0,1],[2.89,1,1],[3.09,0,0],[3.28,1,0],[3.54,0,1],
 [3.98,1,0],[4.22,0,0],[4.46,1,1]
]
function atDesk(t,far){
 let touch=0,down=0,rise=0,which=0
 for(const [onset,side,key] of cadence){
  if(far!==side)continue
  const d=((t-onset+7.2)%4.8)-2.4
  if(abs(d)>.18)continue
  rise=smooth((d+.17)/.085)*(1-smooth((d+.085)/.061))
  touch=smooth((d+.086)/.07)*(1-smooth((d-.062)/.108))
  down=smooth((d+.016)/.032)*(1-smooth((d-.024)/.038))
  which=key
 }
 const r=far?.92:1,theta=t*tau/4.8
 const rest=far?337:344
 const anchor=far?289:243
 const drift=.95*sin(3*theta+far)+.5*sin(5*theta-2*far)
 const wrist=[anchor-22*r+drift*(1-touch),rest-13*r+1.63*touch-1.96*rise+.31*sin(theta*4+far)]
 return {wrist,touch,rise,which,down,r,rest,anchor,far}
}
function keybed(hands){
 // Low-contrast keys, two quiet rows and a shallow front lip.
 path('M203 351L214 334Q215 332 219 332H328L357 353H203Z','#c2cce1',ink,1.95)
 path('M210 349L218 334H316L307 349Z','#7f8fb0')
 for(const h of hands){
  const {far,down,anchor,rest,which}=h
  for(let j=-8;j<=10;j++){
   const x=anchor+j*9
   if(x<(far?220:211)||x>306)continue
   const p=j===-which?down:0
   const y=rest+p*1.38
   const tone=p>.04?'#86a6ff':far?'#d5deef':'#ecf1ff'
   path('M'+(x-3.35)+' '+y+'h7.4l-1.56 4.28h-7.4Z',tone,'#465980',.84)
  }
 }
 box(202,351,179,10.7,3.6,grad(202,351,202,361.7,'#e4eeff','#a5b9de'),'#121b3a',2)
 path('M205 354H305',null,'#f7faff',1.48)
 box(249,354,21,1.6,.8,'#7586dc')
}
function onKeys(h){
 const {wrist:[x,y],r,rest,down,which,touch,rise}=h
 const tip=i=>(rest-y+down*1.38-.72)/r-((i===which)?(1-touch)*2.62:2.67-.56*touch)-.69*rise
 const a=tip(0),b=tip(1),k=(a+b)*.5
 stage(x,y,0,r,()=>{
  // A single inked contour from the cuff over the knuckles and back.
  const silhouette='M-4 -6 C3 -5 9 -9 15 -6 Q22 -4 25 '+(a-5)+
   ' C27 '+(a-1.4)+' 25.5 '+a+' 22 '+a+
   ' Q19.4 '+a+' 18.1 '+(k-2.5)+
   ' Q17.7 '+(b+.25)+' 13 '+b+
   ' Q10.3 '+b+' 9 '+(b-2.36)+
   ' C5.5 '+(b-.4)+' 2.2 7 -4 6 Z'
  path(silhouette,grad(0,-7,0,12,'#ffddba','#ffca9f','#ffb98f'),ink,2.18)
  c.save();c.clip(new Path2D(silhouette))
  path('M-5 2 Q2 6 10 6 Q17 10 27 '+(a-2.5)+' L28 17H-6Z','#eb946c61')
  path('M18.1 '+(k-2.5)+'q-.76 -2.92 -3.6 -4.12 M9 '+(b-2.36)+'q-.77 -2.2 -2.25 -3.11',null,'#b96650',1.03)
  c.restore()
 })
}

function laptop(t,wink){
 const tt=t*tau/4.8,x=208,y=340+1.1*sin(tt*2),z=.414,lean=.085+.018*sin(tt*2),hands=[atDesk(t,0),atDesk(t,1)]
 const local=([a,b])=>[((a-x)*cos(lean)+(b-y)*sin(lean))/z,((b-y)*cos(lean)-(a-x)*sin(lean))/z]
 shadow(265,466,205)
 box(103,287,63,104,19,grad(104,288,156,396,'#93affb','#3d5ac1'),ink,2.45)
 box(111,291,51,88,15,'#6f8ded')
 line(141,368,153,400,ink,7)
 box(125,380,137,17,8,'#3553af',ink,2.6)
 box(131,382,126,5,3,'#7d99e8')
 line(174,397,174,449,ink,9)
 line(172,399,172,448,'#7884a6',3)
 path('M137 458Q175 438 211 458',null,ink,7)
 for(let i of [137,211])oval(i,461,5.6,5.6,ink)
 const arms=hands.map(({wrist,far})=>{
   const w=local(wrist),s=[far?67:-67,-151]
   return [hinge(s,w,far?90:110,far?76:103),w,'typing']
 })
 const p={x,y,z,lean,far:false,tilt:.073+.04*sin(tt*4),wink,legs:[[[76,47],[46,249],.09,1],[[175,28],[200,226],-.13,1]],arms}
 for(const off of [223,441]){
  const foot=off+(off>300?10:-10);line(off,369,foot,460,ink,11);line(off,369,foot,460,'#8d9fce',6)
 }
 drawActor(p)
 box(189,363,285,15,7,'#adc0e3',ink,2.5)
 box(190,363,283,8,4,'#f0f5ff',ink,1.6)
 keybed(hands)
 for(const j of [1,0]){
  onKeys(hands[j])
  stage(x,y,lean,z,()=>cuff(arms[j][0],arms[j][1]))
 }
 path('M296 359L318 273Q320 266 329 266H422Q430 266 427 278L405 359Z',grad(328,278,405,361,'#eeeefd','#b3c6f2','#849add'),ink,2.9)
 path('M302 354L321 276Q322 269 329 269H421Q426 269 424 272L335 274Q328 274 326 281L307 354Z',white)
 glint(365,311,13,blue)
 stage(443,336,0,1,()=>{
  oval(14,8,8,8,null,ink,5.5);oval(14,8,8,8,null,white,2.3)
  box(-15,-4,31,30,6,'#fff6ea',ink,2.1)
  oval(.5,-4,15.5,3.5,'#926044',ink,2)
  line(-11,16,12,16,'#6586dc',3)
  for(let i=0;i<2;i++){
   const a=tt*2+i*3;const dx=sin(a)*2+i*7-6
   path('M'+dx+' -12q-6 -5 0 -11t-1 -10',null,'#8da2d5',1.9)
  }
 })
 return p
}
// The elbow swings from the shoulder. A delayed arc at the elbow carries
// the cuff and the hand together. All joint angles are in the torso frame.
function armArc(base,upper,fore,theta,psi){
 const e=[base[0]+upper*cos(theta),base[1]+upper*sin(theta)]
 const w=[e[0]+fore*cos(psi),e[1]+fore*sin(psi)]
 return [e,w]
}
const fingerAxis=atan2(14,72),fingerSpan=hypot(72,14)
function reachAngles(goal,x,y,z,lean,pitch){
 const dx=(goal[0]-x)/z,dy=(goal[1]-y)/z
 const tip=[dx*cos(lean)+dy*sin(lean),dy*cos(lean)-dx*sin(lean)]
 const across=117+fingerSpan*cos(pitch),perp=fingerSpan*sin(pitch)
 const e=hinge([67,-151],tip,104,hypot(across,perp))
 return [atan2(e[1]+151,e[0]-67),atan2(tip[1]-e[1],tip[0]-e[0])-atan2(perp,across)]
}
function ai(t,wink){
 const cyc=t%6.5,phase=t*tau/6.5
 const tap=gate(cyc,.11,1.12,1.4,2.41),select=gate(cyc,2.4,3.5,4.04,5.23)
 const a0=gate(cyc,.11,1.06,1.39,2.32),a1=gate(cyc,.20,1.15,1.47,2.4)
 const b0=gate(cyc,2.36,3.4,4.02,5.15),b1=gate(cyc,2.47,3.51,4.09,5.24)
 const x=182+3*sin(phase),y=346+1.6*sin(phase*2),z=.391,lean=.025+.056*tap+.083*select
 const pitch=.035-.085*a1+.035*b1+.037*sin(3*phase)*(1-a1-b1)
 const high=reachAngles([295,258],x,y,z,lean,pitch)
 const low=reachAngles([314,340],x,y,z,lean,pitch)
 const upper=(1-a0-b0)*(1.388+.033*sin(phase*2))+high[0]*a0+low[0]*b0
 const fore=(1-a1-b1)*(-.48+.045*cos(2*phase))+high[1]*a1+low[1]*b1
 const angle=fore+fingerAxis+pitch
 const [elbow,[wX,wY]]=armArc([67,-151],104,117,upper,fore)
 const p={x,y,z,lean,tilt:.04+.05*sin(phase-.64)-.06*select,wink,legs:[[[-66,115],[-91-(x-182)/z,234],.03,-1],[[53,112],[62-(x-182)/z,235],-.02,1]],arms:[[[-105,-62],[-116+5*sin(phase),-62+sqrt(101*101-(-11+5*sin(phase))**2)],'rest'],[elbow,[wX,wY],'press',angle]]}
 shadow(x,458,115)
 // The prompt is tapped, followed by a typing indicator and a selectable result.
 const msg='Sort feedback',progress=clamp((cyc-1.5)/.26)*(1-clamp((cyc-5.95)/.4)),response=smooth((cyc-2.63)/.43)
 c.save();c.globalAlpha=smooth(cyc/.22)*(1-smooth((cyc-6.03)/.45))
 lift(278,218,208,49,22,grad(278,205,485,248,'#587aed','#3046bd'))
 type(msg.slice(0,1+Math.floor(msg.length*clamp(cyc/1.1))),295,249,17,white)
 oval(462,242,15,15,white)
 path('M456 243L462 237L468 243M462 238V249',null,blue,2)
 if(cyc>1.08&&cyc<1.55){const ripple=smooth((cyc-1.08)/.47);c.save();c.globalAlpha*=1-ripple;oval(295,258,3+ripple*15,3+ripple*15,null,'#a2c0ff',2);c.restore()}
 if(progress>0){
 c.globalAlpha*=progress
 const W=102+123*response,H=54+48*response
 lift(290,274,W,H,17,'#ffffff','#b4c6fc',1.45)
 glint(316,301,14,blue)
 if(response<.97){for(let i=0;i<3;i++)oval(340+16*i,301+3*sin(12*t-i*1.3),4,4,blue)}
 else {
 type('3 themes',338,307,17,ink)
 for(let i=0;i<3;i++){
 let xx=305+i*67;box(xx,321,58,41,7,i===0&&cyc>3.47?blue:'#deebff')
 let col=i===0&&cyc>3.47?white:'#617ed4'
 type(["UX","Speed","Cost"][i],xx+[17,6,12][i],347,13,col,"700")
 }
 if(cyc>3.47){oval(359,323,11,11,'#2845bb',white,2);path('M354 323L358 327L364 319',null,white,2)}
 }}
 c.restore()
 drawActor(p)
 return p
}
function grad(x0,y0,x1,y1,...cols){const g=c.createLinearGradient(x0,y0,x1,y1);cols.forEach((co,i)=>g.addColorStop(i/(cols.length-1),co));return g}
function lift(x,y,w,h,r,col,edge,size=1){
 c.save();c.shadowColor='#1d328923';c.shadowBlur=17;c.shadowOffsetY=8
 box(x,y,w,h,r,col);c.restore()
 if(edge)box(x,y,w,h,r,null,edge,size)
}
function type(s,x,y,size,col=ink,bold=600){
 c.font=bold+' '+size+'px "Inter","Helvetica Neue",Arial,"DejaVu Sans",sans-serif';c.fillStyle=col;c.fillText(s,x,y)
}
const ease=x=>{x=clamp(x);return x*x*x*(10+x*(-15+6*x))}
function gate(t,a,b,d,e){return ease((t-a)/(b-a))*(1-ease((t-d)/(e-d)))}
function openHand(x,y,a){
 stage(x,y,a,1,()=>{
  path('M-7 -15Q5 -14 15 -24C22 -33 31 -31 29 -22L26 -13Q40 -11 56 -19C65 -24 72 -19 68 -11Q72 -6 65 1Q49 20 29 20Q13 20 -7 14Z',grad(0,-30,0,21,'#ffe3be','#ffc192','#ffad83'),ink,4.9)
  path('M68 -11Q59 -4 47 -3M26 -13Q29 -10 32 -9',null,'#bf6d52',2.45)
 },1)
}
function restingHand(x,y,a,s){
 stage(x,y,a,s,()=>{
  path('M-16 -7 Q-15 8 -19 18 C-25 34 -16 48 -7 46 Q1 52 10 47 Q20 43 17 29 Q30 27 21 14 L15 -7Z',grad(-15,0,10,50,'#ffdfbd','#ffc294','#ffac83'),ink,4.8)
  path('M17 29 Q14 24 12 21 M-7 46 Q-9 41 -8 36',null,'#c57558',2.45)
 },1)
}
function pressHand(x,y,angle){
 stage(x,y,angle,1,()=>{
  path('M-7 -15 Q5 -13 14 -19 Q26 -26 40 -23 L62 -22 C76 -21 76 -6 63 -6 L48 -5 Q52 4 46 9 Q45 15 39 17 Q35 24 24 21 L7 16 L-7 15Z',grad(0,-21,0,20,'#ffdfbc','#ffc39a','#ffac80'),ink,5)
  path('M48 -5 Q43 -6 38 -4 M46 9 Q41 11 36 9 M39 17 L34 16',null,'#b96b50',2.6)
 })
}
// A curled index knuckle supports the chin. The thumb stays folded in.
function chinHand(x,y,a){
 stage(x,y,a,1,()=>{
  path('M-14 6Q-13 -4 -22 -17C-26 -23 -30 -33 -26 -39C-25 -42 -23 -43 -21 -43C-22 -54 -14 -60 -5 -55Q5 -58 10 -47C18 -45 20 -39 19 -33C25 -25 16 -12 15 -6L15 5Z',grad(-9,-53,12,3,'#ffe0bc','#ffc297','#ffaf83'),ink,4.9)
  path('M-21 -43Q-16 -42 -14 -34 M-5 -55Q-2 -52 -3 -47 M10 -47Q11 -45 10 -42',null,'#c57b59',2.45)
 })
}
function cradleHand(x,y,a){
 stage(x,y,a,1,()=>{
  path('M-8 -14C7 -14 12 -20 21 -20Q30 -21 31 -13Q47 -12 56 -17C63 -21 70 -15 67 -8Q65 1 55 7Q43 18 26 17L-8 14Z',grad(17,-19,22,16,'#ffe0bc','#ffc499','#ffac80'),ink,4.9)
  path('M66 -7Q60 -2 52 -1 M31 -13Q26 -12 23 -10',null,'#be7152',2.35)
 })
}
// Elbow from the intersection of two fixed-length arcs, the bend direction
// stays on one branch for the entire action.
function hinge(s,w,l1,l2,flip=1){
 const x=w[0]-s[0],y=w[1]-s[1],d=hypot(x,y)
 const m=(d*d+l1*l1-l2*l2)/(2*d),n=flip*sqrt(max(0,l1*l1-m*m))
 return [s[0]+(x*m-y*n)/d,s[1]+(y*m+x*n)/d]
}
// The shoulder line begins at the collar. Each pose has a different sweep
// between that line, the inside fold and the ribbed end of the sleeve.
function atEnd(e,w){
 const a=atan2(w[1]-e[1],w[0]-e[0]),u=cos(a),v=sin(a)
 return (back,across)=>[w[0]-back*u+across*v,w[1]-back*v-across*u]
}
function fabric(outline,shadow,light,fold,back=false){
 const dye=back?grad(62,-187,75,-41,'#29395f','#1b2848','#161f3e'):grad(-50,-192,-25,-18,'#354975','#283861','#203359')
 const hem=new Path2D(outline)
 c.save()
 c.fillStyle=dye;c.fill(hem)
 c.clip(hem)
 path(shadow,back?'#1019369d':'#101a38c9')
 path(light,back?'#758ab228':'#819aca46')
 if(fold)path(fold,null,back?'#101938':'#141e3c',3.8)
 c.restore()
 c.strokeStyle=ink;c.lineWidth=5.9;c.stroke(hem)
}
function workingSleeve(side,e,w){
 const P=atEnd(e,w)
 if(side===1){
  // The sleeve on the other side of the desk tucks behind the ribcage.
  fabric('M35 -190 C78 -179 88 -158 94 -125 Q104 -104 103 -96 Q109 -94 108 -86 L'+P(15,22)+' Q'+P(6,22)+' '+P(5,16)+' L'+P(4,-17)+' Q'+P(8,-23)+' '+P(21,-22)+' Q73 -33 63 -56 Q58 -69 66 -89 Q70 -109 60 -137',
   'M40 -112 Q75 -119 77 -76 Q97 -58 144 -50 L135 -2 H36Z',
   'M61 -176 Q94 -163 91 -98 L84 -125 Q83 -145 61 -176','M107 -86 Q93 -85 87 -80',true)
 }else{
  const [x,y]=e
  fabric('M-34 -191 C-71 -187 -86 -174 -95 -145 Q-104 -117 '+[x-24,y-39]+
   ' Q'+[x-29,y-27]+' '+[x-26,y-16]+' C'+[x-39,y+14]+' '+[x-18,y+27]+' '+[x-1,y+27]+
   ' Q'+[x+18,y+33]+' '+P(24,-23)+' Q'+P(14,-26)+' '+P(6,-16)+' L'+P(6,15)+
   ' Q'+P(13,26)+' '+P(27,22)+' Q'+[x+44,y-19]+' '+[x+25,y-24]+
   ' Q'+[x+33,y-36]+' -59 -104 Q-57 -125 -52 -139',
   'M-51 -153 C-57 -101 -68 -73 -85 -63 Q-55 -67 -36 -54 Q-11 -46 8 -48 L12 -160 Z M-133 -50 Q-117 -26 -104 -26 Q-93 -25 -78 -29 Q-48 -15 32 -24 L26 13 H-148Z',
   'M-40 -185 Q-89 -179 -96 -127 Q-94 -104 -100 -87 Q-86 -101 -82 -128 Q-77 -168 -40 -185 M-93 -63Q-75 -71 -41 -49Q-72 -58 -93 -63',
   'M'+[x+26,y-24]+' q-9 -4 -18 1 M'+P(17,-18)+' Q'+P(27,-8)+' '+P(35,-10))
 }
}
function quietSleeve(e,w){
 const P=atEnd(e,w),[x,y]=e
 fabric('M-34 -191 Q-87 -185 -99 -137 Q-110 -100 '+[x-22,y-24]+
  ' Q'+[x-29,y-14]+' '+[x-26,y-5]+' Q'+[x-33,y+10]+' '+[x-26,y+28]+
  ' Q'+P(30,-28)+' '+P(21,-24)+' Q'+P(13,-27)+' '+P(6,-17)+' L'+P(5,17)+
  ' Q'+P(14,25)+' '+P(24,23)+' Q'+[x+22,y+32]+' '+[x+24,y-4]+
  ' Q-75 -96 -55 -133',
  'M-44 -155 Q-85 -106 -93 -65 Q-96 -46 -104 -29 Q-123 -12 -151 -17 L-148 47 H-49Z',
  'M-46 -185Q-105 -180 -119 -76Q-105 -87 -94 -131Q-83 -167 -46 -185 M-134 -60Q-112 -64 -105 -73Q-112 -59 -134 -53',
  'M'+[x-22,y-8]+'q8 5 19 4 M'+P(15,20)+' Q'+P(22,9)+' '+P(24,4))
}
function speakingSleeve(e,w,jacket=false){
 const P=atEnd(e,w),[x,y]=e
 // A short crease travels with the inside of the bend. The much longer
 // outside edge rounds the elbow and leads all the way down to the cuff.
 const dx=w[0]-x,dy=w[1]-y,len=hypot(dx,dy)
 const u=dx/len,v=dy/len
 const F=(f,d)=>[x+f*u+d*v,y+f*v-d*u]
 const inner=F(31-10*v,24.5)
 const root=jacket?[72,-177]:[32,-192]
 const U=jacket?[108,-171]:[85,-184]
 const Y=jacket?-126:-142
 const A=jacket?85:67
 const outer=[x-24,y+9]
 const contour='M'+root+' C'+U+' '+[x+7,y-51]+' '+inner+
   ' Q'+F(46,26)+' '+P(27,22)+' Q'+P(15,26)+' '+P(6,16)+' L'+P(6,-16)+
   ' Q'+P(13,-25)+' '+P(20,-23)+' Q'+F(27,-29)+' '+F(5,-26)+
   ' C'+F(-11,-26)+' '+[x-16,y+25]+' '+outer+
   ' Q'+[x-31,y-2]+' '+[mix(A,x,.73)-24,mix(Y,y,.73)+1]+
   ' Q'+[mix(A,x,.38)-23,mix(Y,y,.38)]+' '+[A-13,Y+14]
 const shade='M'+[A-5,Y-7]+' Q'+[x-11,y-14]+' '+F(0,-15)+' Q'+F(9,-24)+' '+P(6,-11)+
   ' L'+P(0,-50)+' L'+[x-48,y+50]+' L'+[A-49,Y+28]+'Z'
 const gleam='M'+[A-8,Y-30]+' Q'+[x-5,y-62]+' '+inner+' Q'+[x-12,y-44]+' '+[A-8,Y-30]+'Z M'+F(13,10)+'Q'+F(45,28)+' '+P(13,16)+' Q'+F(43,13)+' '+F(13,10)
 const crease='M'+inner+' Q'+F(24,19)+' '+F(17,11)+' M'+P(18,-19)+'Q'+P(26,-9)+' '+P(34,-8)
 if(!jacket)fabric(contour,shade,gleam,crease)
 else {
  path(contour,grad(88,-173,x,y+20,'#576e95','#435b82','#354966'),ink,6)
  c.save();c.clip(new Path2D(contour));path(shade,'#26354d9c');path(gleam,'#708aba68');path(crease,null,'#283b5a',3);c.restore()
 }
}
function poisedSleeve(e,w,under){
 const P=atEnd(e,w),[x,y]=e
 if(under){
  fabric('M-34 -191 Q-82 -185 -93 -143 Q-102 -102 -108 -75 Q-115 -65 -111 -57 Q-118 -33 -96 -23 C-72 -11 -25 0 '+P(27,-23)+' Q'+P(16,-26)+' '+P(6,-18)+' L'+P(5,15)+' Q'+P(9,25)+' '+P(26,22)+' Q-28 -54 -59 -68 Q-59 -114 -54 -136',
    'M-41 -163 Q-73 -117 -71 -65 Q-57 -52 -47 -48 Q-15 -35 44 -40 L39 -170Z M-121 -58 Q-82 -19 61 -13 L72 18 H-126Z',
    'M-42 -186Q-91 -178 -102 -79Q-83 -102 -80 -136Q-74 -162 -42 -186 M-86 -68Q-65 -72 -46 -54 Q-64 -61 -86 -68',
    'M-59 -68 q-7 -5 -21 -4 M'+P(20,-19)+'q-5 6 -15 7')
 }else{
  const shoulder='M33 -192 Q82 -181 103 -141 Q'+[x+30,y-28]+' '+[x+20,y+4]+' Q'+[x+16,y+18]+' '+[x-6,y+12]+' Q87 -75 55 -126'
  fabric(shoulder,'M53 -165 L156 -74 L112 -29 H33Z','M60 -177 Q98 -147 117 -90 Q105 -144 60 -177',null,true)
  const d='M'+[x+21,y-4]+' Q'+[x+15,y+28]+' '+[x-12,y+20]+
   ' Q'+[x-32,y+11]+' '+P(21,22)+'Q'+P(11,27)+' '+P(6,16)+'L'+P(6,-16)+
   ' Q'+P(10,-25)+' '+P(22,-24)+' Q'+[x+12,y-41]+' '+[x+21,y-4]
  fabric(d,'M'+P(19,14)+'Q'+[x-10,y+13]+' '+[x+30,y+5]+' L'+[x+8,y+60]+'L'+P(0,39)+'Z',
   'M'+P(22,-18)+' Q'+[x+8,y-30]+' '+[x+9,y-12]+' Q'+[x+21,y-33]+' '+P(22,-18),'M'+P(20,17)+'Q'+P(33,14)+' '+P(34,9))
 }
}
function cuff(e,w,alt=false){
 const a=atan2(e[0]-w[0],w[1]-e[1])
 stage(...w,a,1,()=>{
  path('M-20 -15 Q0 -10 20 -15 L18 1 Q0 6 -18 1Z',alt?'#43577b':'#263555',ink,4.4)
  path('M-12 -9L-11 -3 M-5 -8L-4 -2',null,alt?'#6e85a9':'#485981',2.5)
 })
}
function tailoredArm(side,e,w,kind='rest',a=null){
 const [x,y]=w
 if(kind==='typing'){workingSleeve(side,e,w);return}
 if(kind==='think'||kind==='support')poisedSleeve(e,w,kind==='support')
 else if(side===-1)quietSleeve(e,w)
 else speakingSleeve(e,w)
 if(kind==='support')cradleHand(x,y,a)
 else if(kind==='palm')openHand(x,y,a)
 else if(kind==='press')pressHand(x,y,a)
 else if(kind==='think')chinHand(x,y,a)
 else restingHand(x,y,a===null?atan2(e[0]-x,y-e[1]):a,side)
 cuff(e,w)
}

function journal(){
 stage(-131,-86,.22,1,()=>{
 box(-25,0,126,147,16,'#1644bc',ink,7)
 box(-17,6,108,130,11,grad(-25,30,96,114,'#668fff','#2751c9','#153797'))
 path('M-6 5H80Q96 5 94 26L93 126Q92 138 84 138L85 24Q85 13 75 13H-7Z','#9cc1ff')
 line(-3,12,-3,115,'#2142a6',4)
 })
}
function landscape(x,y,w,h,u){
 stage(x,y,0,w/200,()=>{
 c.save();c.beginPath();c.roundRect(0,0,200,116,13);c.clip()
 box(0,0,200,116,13,grad(0,0,0,114,'#90b4fc','#c3ddff','#ffdfbb'))
 oval(137,42,16,16,'#fff4cc')
 path('M-5 67Q20 66 49 41Q63 27 88 60Q99 73 126 69L166 55Q186 49 210 70V123H-5Z','#7694d9')
 path('M-2 81Q21 58 54 63Q77 67 99 86Q116 94 148 73Q195 48 202 54V125H-2Z','#4662bf')
 path('M-2 85Q44 78 67 91Q97 105 124 96Q174 70 205 77V118H-3Z','#21377b')
 path('M50 115Q84 102 130 90Q103 99 95 116Z','#98b4ff')
 const px=11+177*smooth(u/2.12)
 box(px-47,0,47,116,0,grad(px-47,0,px,0,'#f2f6ff00','#ffffff61'))
 line(px,0,px,116,'#f7ffff',1.6)
 c.restore()
 for(const sx of [-1,1])for(const sy of [-1,1])stage(sx===1?15:185,sy===1?14:102,0,sx,()=>path('M0 13V5Q0 0 5 0H14',null,'#fff',2.8),sy)
 },h/116)
}
function deck(i,t){
 const title=['Photo AI','Insights','Next steps'][i]
 type(title,305,174,22,'#162149',700)
 for(let j=0;j<3;j++)oval(449+12*j,166,i===j?3.7:2.8,i===j?3.7:2.8,i===j?blue:'#c4cfea')
 if(i===0){
  landscape(302,189,188,108,t)
  const k=smooth((t-1.61)/.33)
  if(k>0)stage(458,268,-.04,k,()=>{oval(0,0,16,16,blue,white,2.7);path('M-7 0L-2 5L8 -6',null,white,3)})
 }else if(i===1){
  for(let j=0;j<4;j++)line(305,198+32*j,489,198+32*j,'#e4ecfb',1.5)
  const curve='M305 277C327 278 337 247 353 248C378 249 385 268 401 253C420 233 424 203 443 214C465 227 478 202 486 199'
  path(curve+'V296H305Z',grad(0,202,0,296,'#8faeff9c','#cedfff25'))
  path(curve,null,'#3757d3',4)
  const progress=clamp((t-.25)/1.67)
  const j=progress<.36?0:progress<.68?1:2
  const [px,py]=[[353,248],[401,253],[443,214]][j]
  oval(px,py,12,12,'#4069e52e')
  oval(px,py,6,6,'#3757d3',white,2.8)
 }else{
  for(let j=0;j<3;j++){
   const pos=205+36*j,k=smooth((t-.18-j*.84)/.34)
   box(305,pos-12,24,24,8,'#eef3ff','#b1c1ee',1.5)
   if(k>0)stage(317,pos,0,k,()=>{box(-12,-12,24,24,8,blue);path('M-5 0L-1 4L6 -4',null,white,2.5)})
   type(['Test','Refine','Launch'][j],344,pos+6,17,'#26355c')
  }
 }
}
function present(t,wink){
 const r=t%3.2,idx=Math.floor(t/3.2)%3,A=r*tau/3.2
 const flip=smooth((r-2.78)/.42),liftHand=sin(A-.28),breath=sin(A*2+.4)
 const x=165+1.25*liftHand,y=344+1.4*breath,z=.407
 const lean=-.02+.036*liftHand,tilt=.08-.063*sin(A-.65)+.022*cos(A*2.0)
 const talk=(.46+.54*abs(sin(A*4)))*(.65+.35*sin(A*7))*(1-smooth((r-2.36)/.35))*smooth(r/.17)
 const lift0=gate(r,.03,.92,2.0,3.12),lift1=gate(r,.17,1.04,2.13,3.18)
 const elbowPitch=1.227-.29*lift0+.024*cos(A)
 const forePitch=.225-.647*lift1-.026*sin(2*A)
 const [bend,wrist]=armArc([67,-151],111,105,elbowPitch,forePitch)
 const palm=forePitch+.155+.042*sin(A-.78)
 const raised=2.6*sin(A-.3)-10*sin(flip*PI)
 shadow(156,461,118,.79)
 stage(393,223-raised,-.043+.026*cos(A),1,()=>{
  c.translate(-393,-223)
  stage(405,222,.112+.032*sin(A),1,()=>{
   c.translate(-405,-222)
   box(293,134,222,182,20,'#9eb5fa','#8baaf7',1.6)
   box(302,139,212,174,19,grad(301,147,484,309,'#527afb','#2d47b9'))
  })
  lift(282,131,225,183,20,grad(282,130,503,314,'#ffffff','#f8fbff'),'#8198df',1.6)
  c.save();c.beginPath();c.roundRect(285,134,219,177,18);c.clip()
  stage(-225*flip,0,0,1,()=>deck(idx,r))
  if(flip)stage(225*(1-flip),0,0,1,()=>deck((idx+1)%3,0))
  c.restore()
 })
 const p={x,y,z,tilt,lean,wink,talk,beforeArms:journal,
 legs:[[[-96,118],[-120-3*liftHand,237-3.5*breath],-.025,-1],[[42,116],[51-3*liftHand,236-3.5*breath],-.02,1]],
 arms:[[[-103,-69],[-119,21],'rest',.1],[bend,wrist,'palm',palm]]}
 drawActor(p)
 return p
}
function think(t){
 const r=t%6.4,a=tau*r/6.4
 const ponder=gate(r,.23,1.35,4.96,6.24),look=gate(r,1.24,2.42,3.59,5.05)
 const lean=-.013+.028*sin(a),tilt=.027-.146*look+.032*sin(2*a+.42)
 const x=237+2.5*sin(a),y=343+1.2*cos(2*a),z=.416
 // The free hand sweeps up in one arc and comes to rest below the chin.
 const upper=.446-.115*gate(r,.1,1.17,4.87,6.14)-.18*tilt*ponder
 const ex=67+109*sin(upper),ey=-151-10*ponder+109*cos(upper)
 const elbowAngle=mix(-2.51,-2.06-.35*tilt,ponder)
 const hx=ex+120*cos(elbowAngle),hy=ey+120*sin(elbowAngle)
 // Keep the other palm directly beneath the moving elbow.
 const support=[47+.55*(ex-104),ey+27]
 const p={x,y,z,lean,tilt,wink:0,
 legs:[[[-80,115],[-102-6*sin(a),236-3*cos(2*a)],.025,-1],[[53,116],[62-6*sin(a),236-3*cos(2*a)],-.02,1]],
 arms:[[[-86,-52],support,'support',-.055-.04*ponder],[[ex,ey],[hx,hy],'think',elbowAngle+1.74+.60*tilt]]}
 shadow(237,460,121,.86)
 const pop=gate(r,.95,1.78,4.64,5.47)
 if(pop>.01){
  c.save();c.globalAlpha*=pop
  stage(391,145+6*(1-pop)-2*sin(2*a),0,.91+.09*pop,()=>{
   oval(-48,47,4.6,4.6,'#859df5');oval(-32,35,6.8,6.8,'#7191ef')
   lift(-44,-28,93,50,25,'#fff','#adbefb',1.7)
   for(let j=-1;j<=1;j++){
    const bounce=.5+.5*sin(3*a-1.1*j)
    oval(2+j*19,-2-5*bounce,4.6,4.6,['#718ae6','#3957c3','#455cd8'][j+1])
   }
  })
  c.restore()
 }
 drawActor(p);return p
}
function coworker(t,answer,nod){
 const a=t*tau/7.6
 const tan='#c98056',paper='#fcfaff'
 stage(397,367,0,.328,()=>{
  // Relaxed, open collared jacket and loafers.
  for(const s of [-1,1])stage(0,0,0,s,()=>{
   path('M0 -18L90 -18Q87 82 106 210L103 234L17 234L4 32Z',grad(9,0,102,228,'#283653','#19233d'),ink,7)
   path('M35 40L57 202L45 206Z','#425070')
   path('M18 215C49 210 74 221 102 219Q141 230 143 258Q101 272 19 262Z','#6b4031',ink,7)
   path('M21 252L142 248L143 265H20Z',ink)
   line(86,231,109,228,'#a26b4d',5)
  },1)
  stage(0,0,-.024+.029*sin(a),1,()=>{
   path('M60 -165Q129 -166 135 -73L132 6L85 23Z','#475b7f',ink,7)
   path('M111 -5Q99 20 105 47C112 56 123 45 124 39Q138 38 139 17L134 -9Z',tan,ink,6)
   path('M-91 -154Q-57 -196 -22 -192H44Q107 -176 105 -123L107 23L51 27L13 3L-32 28H-97Z',grad(-65,-151,88,3,'#506489','#2b3e61'),ink,8)
   path('M-52 -168L-29 -195H18L42 -163L4 2H-35Z',paper,ink,6)
   path('M-54 -192L-16 -171L20 -196V-233H-50Z',tan,ink,6)
   path('M-22 -165L-49 -129L-61 -174L-51 -191ZM-18 -165L17 -196L39 -178L20 -133Z','#ecf4ff',ink,5)
   path('M-58 -174L-84 -139L-66 -124L-78 -111L-27 12ZM42 -170L70 -140L50 -121L65 -102L-1 4Z','#6b82a8',ink,5)
   line(51,-71,87,-76,'#b9cce6',6)
   stage(-2,-219+nod*15,-.045+.032*sin(2*a)-.05*nod,1,()=>{
    path('M-183 -171C-220 -310 -129 -374 -26 -370Q154 -376 194 -265Q218 -194 173 -91L107 -61L-142 -96Z','#272034',ink,8)
    oval(151,-106,40,42,tan,ink,7)
    path('M-177 -201C-172 -293 -90 -328 32 -302Q143 -288 159 -174L142 -91Q121 4 -16 15Q-149 27 -173 -77Q-190 -121 -177 -201Z',grad(-118,-180,138,22,'#ffc99b','#e4a076','#c77d57'),ink,7)
    path('M-158 -221Q-190 -229 -216 -285Q-188 -277 -186 -310Q-184 -327 -201 -342Q-170 -330 -123 -360Q-17 -425 87 -369Q194 -342 198 -249Q191 -184 151 -128Q137 -194 109 -207Q72 -222 59 -271Q-64 -197 -158 -221Z',grad(-18,-391,8,-208,'#674134','#2e2330'),ink,9)
    path('M-182 -297Q-124 -294 -54 -351Q-8 -389 51 -360Q11 -367 -36 -327Q-129 -253 -182 -297M93 -338Q144 -319 162 -261Q134 -302 93 -307Z','#865643')
    path('M-166 -257Q-83 -232 43 -306M81 -302Q108 -246 156 -233',null,'#211a25',6)
    const blink=gate(t%7.6,2.05,2.16,2.23,2.38)+gate(t%7.6,6.62,6.73,6.79,6.94)
    for(let j=0;j<2;j++){
     const x=j?48:-116
     stage(x,-126,0,1,()=>{
      path('M-35 -6Q-8 -44 35 -3Q8 27 -35 -6Z','#fffaf1','#372337',4)
      oval(-8,-5,19,19,'#311e26');oval(-13,-11,5,5,white)
     },max(.045,1-blink))
     path('M'+(x-40)+' -180q28 -15 70 -4',null,'#362337',10)
     box(x-58,-165,118,87,37,'#80b9de0c','#192442',7)
     path('M'+(x-42)+' -139q5 -13 28 -15',null,'#ffffff96',5)
    }
    path('M-56 -138Q-32 -157 -10 -138M108 -134L158 -153',null,'#192442',7)
    path('M-44 -104L-54 -92L-39 -87',null,'#ad5e47',5)
    const opening=answer*(.4+.6*abs(sin(14*t)))
    path('M-70 -52Q-28 -38 9 -56Q-24 '+(-28+37*opening)+' -70 -52Z','#7e3b37','#6f322b',4)
    if(opening>.53)path('M-55 -48Q-24 -39 -1 -52Q-21 -35 -55 -48Z',white)
   })
   const lift=gate(t,3.42,4.28,6.3,7.15),unfold=gate(t,3.55,4.43,6.42,7.26)
   const pitch=.816-1.114*unfold+.04*sin(4*a)
   const [joint,target]=armArc([85,-137],92,85,1.318-.32*lift,pitch)
   const x=-target[0],y=target[1],hand=[x,y],bend=[-joint[0],joint[1]]
   stage(0,0,0,-1,()=>speakingSleeve([-bend[0],bend[1]],[-x,y],true),1)
   stage(x,y,-pitch-.116,-1,()=>{
     path('M-10 -19L6 -20L24 -31Q33 -36 33 -27L27 -16L62 -22Q78 -21 70 -12L57 -5Q66 0 57 6Q42 26 8 18L-12 14Z',tan,ink,5)
     path('M57 -6L39 -1M52 7L38 10',null,'#99573e',3)
   },1)
   cuff(bend,hand,true)
  })
 })
}
function meeting(t){
 const r=t%7.6,a=r*tau/7.6
 const question=gate(r,.08,.8,2.58,3.33),reply=gate(r,3.39,4.14,6.31,7.06)
 const nod=gate(r,2.6,2.94,3.05,3.44),listen=gate(r,5.48,5.85,5.94,6.27)
 const x=147+1.7*sin(a),y=365+1.3*cos(2*a)+listen*4.5,z=.331
 const invite=gate(r,.06,.94,2.46,3.44),open=gate(r,.18,1.07,2.57,3.55)
 const pitch=.696-1.016*open+.041*sin(3*a)
 const [bend,offer]=armArc([67,-151],101,94,1.309-.295*invite+.022*sin(2*a),pitch)
 const p={x,y,z,wink:0,lean:.017+.04*question,tilt:.07+.043*sin(2*a)+.067*listen,talk:question*(.46+.54*abs(sin(13*r))),
 legs:[[[-70,120],[-88-5*sin(a),235-4*cos(2*a)-listen*13],.02,-1],[[45,117],[67-5*sin(a),236-4*cos(2*a)-listen*13],-.02,1]],
 arms:[[[-101,-68],[-112,27],'rest',.06],[bend,offer,'palm',pitch+.155+.031*sin(3*a-.45)]],beforeArms:journal}
 shadow(143,458,104,.78);shadow(390,457,95,.68)
 coworker(r,reply,nod)
 drawActor(p)
 function bubble(f,left){
  if(f<.001)return
  c.save();c.globalAlpha*=f
  stage(left?217:310,119+8*(1-f),0,.95+.05*f,()=>{
   const col=left?blue:'#fff',sx=left?-1:1
   lift(-120,-26,240,52,24,col,left?null:'#a9baf5',1.5)
   stage(0,0,0,sx,()=>path('M48 21Q71 35 85 40L78 21Z',col),1)
   c.textAlign='center'
   type(left?'Ready for a pilot?':"Let’s start Monday.",0,7,19,left?'#fff':ink,600)
  })
  c.restore()
 }
 bubble(question,true);bubble(reply,false)
 return p
}

const modes=[present,laptop,ai,think,meeting]
return function paintScene(mode,t){
 c.clearRect(0,0,540,540);c.save();c.lineCap='round';c.lineJoin='round'
 const wash=grad(94,127,348,454,'#dee8ff','#e3ebff','#eff3ff');oval(258,271,217,163,wash,null,0,-.42)
 let p=modes[mode](t,mode===0?gate(t%9.6,5.74,5.88,6.02,6.18):mode===2?gate(t%6.5,4.23,4.36,4.55,4.71):mode===1?gate(t%4.8,3.51,3.64,3.78,3.91):0)
 c.restore()
 return p
}
}

// One complete cycle per scene, in the same order as makeStage.
// The presentation contains three slides of 3.2 seconds each.
window.startPhoebe=function(root){
 const canvas=root.querySelector('canvas'), ctx=canvas.getContext('2d')
 if(!ctx||!ctx.roundRect||!window.Path2D)return {state(){}}
 ctx.scale(2,2)
 const duration=[3*3200,4800,6500,6400,7600]
 const cycle=duration.reduce((sum,ms)=>sum+ms,0)
 let draw, running=false, scene=0, elapsed=0, last=null, frame=0

 function tick(now){
  if(!running)return
  if(last===null)last=now
  const delta=now-last
  if(delta>=15){
   last=now
   // Carry over the fraction of a frame after a cut so timing never drifts.
   elapsed+=delta%cycle
   while(elapsed>=duration[scene]){
    elapsed-=duration[scene]
    scene=(scene+1)%duration.length
   }
   draw(scene,elapsed/1000)
  }
  frame=requestAnimationFrame(tick)
 }
 function state(visible,play){
  const active=visible&&play
  if(active===running)return
  running=active
  // A pause, hidden tab, open demo or offscreen hero freezes the current frame.
  last=null
  if(running&&draw)frame=requestAnimationFrame(tick)
  else cancelAnimationFrame(frame)
 }

 // Keep the original poster if canvas or either of the face layers is unavailable.
 Promise.all(['assets/mini-open.webp','assets/mini-wink.webp'].map(url=>new Promise((resolve,reject)=>{
  const im=new Image()
  im.onload=()=>resolve(im)
  im.onerror=reject
  im.src=url
 }))).then(images=>{
  draw=makeStage(ctx,images)
  draw(0,0)
  root.querySelector('.mini-poster').hidden=true
  canvas.hidden=root.querySelector('#motion').hidden=false
  if(running)frame=requestAnimationFrame(tick)
 }).catch(()=>{draw=null})
 return {state}
}
})();
