/* A common, deterministic 70 s timeline for the website and the rendered film. */
const Film = (()=>{
const scenes = [
  ['그날, 미안하단 한마디가','왜 그렇게 어려웠을까.'],
  ['눈이 자꾸 감기는데도','네가 울까 봐, 그게 더 무서웠어.'],
  ['그 눈밭에 남겨 둔 게','빨간 목도리 하나뿐이라서.'],
  ['다시 눈을 떴을 땐,','손에 닿는 게 아무것도 없었어.'],
  ['손끝에 눈꽃 하나를 피우는 데','꼬박 한 계절이 걸렸어.'],
  ['겨울이 아무리 추워도 난 괜찮아.','결국 봄은 오기 마련이니까…'],
  ['널 다시 만나겠다는 소원 하나로','다섯 해 만에 이 산의 신령이 됐어.'],
  ['잠깐만.','나, 저 발소리 알아.'],
  ['눈은 그치게 할 수 있는데','이상하지, 눈물은 안 멎네.'],
  ['그날 혼자 나가서 미안해.','이 말, 참 오래 걸렸다.'],
  ['맞아, 내가 기다려온 건'],
  ['너라는 이름의 봄이었어.'],
  ['다녀왔어.','정말 많이 보고 싶었어.']
];
// Focal point, focal height, start/end focal lengths, lateral drift
const shots=[
 [.385,.276,1.02,1.13,.045],[.36,.33,1.11,1.29,-.035],[.512,.54,1.24,1.01,.015],
 [.485,.272,1.05,1.185,-.03],[.495,.364,1.23,1.045,.04],[.407,.307,1.04,1.16,.076],
 [.508,.321,1.23,1.015,-.01],[.49,.317,1.20,1.052,.034],[.491,.297,1.09,1.195,-.03],
 [.45,.298,1.185,1.02,-.046],[.456,.313,1.06,1.174,.063],[.50,.3,1.164,1.008,0],
 [.41,.213,1.02,1.147,-.06]
];
const clamp=(n,l=0,h=1)=>Math.max(l,Math.min(h,n));
const fade=(x)=>clamp(x)**2*(3-2*clamp(x));
const mix=(a,b,t)=>a+(b-a)*t;
const TAU=Math.PI*2;
const cycle=x=>x-Math.floor(x);
function particles(n){
 let seed=1719;
 const rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
 return Array.from({length:n},()=>[rand(),rand(),rand(),rand(),rand()]);
}
const motes=particles(360);
function petal(c,s,shade){
 c.beginPath();c.moveTo(0,s);
 c.bezierCurveTo(-s*.84,s*.1,-s*.65,-s,0,-s*.78);
 c.lineTo(.12*s,-.47*s); c.lineTo(.28*s,-.8*s);
 c.bezierCurveTo(.92*s,-.68*s,.57*s,.45*s,0,s);
 c.fillStyle=shade?'#ffaec3':'#ffdfeb';c.fill();
 c.beginPath(); c.moveTo(0,s);c.quadraticCurveTo(.29*s,.22*s,.11*s,-.47*s);c.quadraticCurveTo(-.13*s,-.48*s,0,s);c.fillStyle='#fff8f9ab';c.fill();
}
function glint(c,x,y,r){
 c.beginPath();c.moveTo(x,y-r);
 for(let k=0;k<4;k++){
   let a=(k-1)*Math.PI*.5;
   c.quadraticCurveTo(x+r*.075*(Math.cos(a)-Math.sin(a)),y+r*.075*(Math.sin(a)+Math.cos(a)),x-r*Math.sin(a),y+r*Math.cos(a))
 }c.fillStyle='#ffffff';c.fill();
}
function halo(c,x,y,r,col,end){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,end);
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function weather(c,w,h,t,{petals=0,wind=0,intensity=1,overlay=false,opacity=1}={}){
 const unit=Math.max(w,h*1.2)/1440;
 c.save();
 for(let i=0; i<Math.min(motes.length,(overlay?148:190)*intensity);i++){
   let [u,v,z,b,f]=motes[i];
   const gust=wind*(.3+z*.6);
   let x=cycle(u+.013*t*(b-.5)+Math.sin(f*31+t*(.4+b*.31))*.023-gust)*1.14*w-.07*w;
   let y=cycle(v+(.015+.039*b+.013*z)*t+gust*.53)*1.16*h-.08*h;
   let s=(.52+2.24*z*z)*unit, a=(.42+.58*f)*(.78+.22*Math.sin(4*b+t*(1.4+f)));
   c.globalAlpha=opacity*a;
   if(i%11===0){
      let k=Math.pow(.5+.5*Math.sin(5*z+t*(.6+v*.94)),3);
      if(k>.1){c.globalAlpha*=k;glint(c,x,y,unit*(4+f*12))}
   }else if(i%13===1){
      halo(c,x,y,s*5.6,'#ffffffea','#ffffff00')
   }else if((i*67%100)/100<petals){
      c.save();c.translate(x,y);c.rotate(b*TAU+.34*t+Math.sin(t+f*5)*.48);c.scale(.5+.50*Math.sin(b*TAU+t*.84),1);petal(c,s*4.2+unit*2.1,i%3!==0);c.restore();
   }else{
      c.fillStyle='#ffffff';c.beginPath();c.arc(x,y,s,0,TAU);c.fill()
   }
 }
 c.restore()
}
function grad(c,w,h,colors){
 let g=c.createLinearGradient(0,0,0,h);
 for(let [pos,color] of colors)g.addColorStop(pos,color);
 c.fillStyle=g;c.fillRect(0,0,w,h);
}
function frame(c,w,h,t,images,stationary=false){
 t=clamp(t,0,70);
 const ar=w/h, portrait=ar<1.04, narrow=ar<.72;
 const shot=Math.min(Math.floor(t/5),12);
 const beat=t-shot*5;
 const spring=fade((t-34.35)/1.4);
 const paint=(i,at,opacity=1)=>{
   const im=images[i];
   if(!im?.width)return;
   let [fx,fy,z0,z1,drift]=shots[i];
   const p=stationary?.5:clamp((at+.52)/6.04), q=mix(p,fade(p),.55);
   const hh=portrait?h*(narrow?.765:.92):h;
   const zoom=mix(z0,z1,q), s=Math.max(w/im.width,hh/im.height)*zoom;
   const iw=im.width*s,ih=im.height*s;
   const left=clamp(w*(.5+(p-.5)*drift)-iw*fx,w-iw,0);
   const eye=.33+(i===2?.12:0);
   const top=clamp(h*(eye+(q-.5)*.02)-ih*fy,hh-ih,0);
   c.globalAlpha=opacity;c.drawImage(im,left,top,iw,ih); c.globalAlpha=1;
 };
 c.fillStyle='#15243e';c.fillRect(0,0,w,h);
 let i=Math.min(12,Math.max(0,Math.floor((t+.56)/5)));
 if(i>0 && t-i*5<.56){
   paint(i-1,t-(i-1)*5);
   paint(i,t-i*5,fade((t-i*5+.56)/1.12));
 }else paint(i,t-i*5);
 const dying=fade((t-5)/4.88)*fade((12-t)/2.07);
 c.fillStyle='rgba(23,47,93,'+(.055+.45*dying)+')';c.fillRect(0,0,w,h);
 if(dying>0){
  const g=c.createRadialGradient(w*.42,h*.34,0,w*.42,h*.34,Math.max(w,h)*.71);
  g.addColorStop(0,'rgba(4,11,26,'+(.63*dying**6)+')');
  g.addColorStop(1,'rgba(2,9,19,'+dying+')');c.fillStyle=g;c.fillRect(0,0,w,h)
 }
 if(i>=3&&i<=7){
   const f=fade((t-14.8)/2)*fade((36-t)/1.6);
   c.globalAlpha=f;
   halo(c,w*(.13+.23*Math.cos(t*.4)),.74*h,.65*h,'#83deff54','#4b99ff00');
   c.globalAlpha=1;
 }
 if(spring>0){
   c.globalAlpha=spring*.75;halo(c,w*(.86+.11*Math.sin(.4*t)),.28*h,.86*h,'#fff3d567','#ffd2b600');c.globalAlpha=1;
 }
 if(portrait){
   const color=spring>.55?'53,40,66':'18,31,56';
   grad(c,w,h,[[0,'rgba('+color+',0.37)'],[.23,'rgba('+color+',0)'],[.47,'rgba('+color+',0)'],[narrow?.762:.912,'rgb('+color+')'],[1,'rgb('+color+')']]);
 }else{
   grad(c,w,h,[[0,'#0d13333f'],[.27,'#0b193000'],[.48,'#0b153000'],[.77,'#0d152ea3'],[1,'#080f24d8']]);
 }
 const fadeOut=fade((t-64.25)/1.43);
 if(fadeOut>0){
    c.globalAlpha=fadeOut;grad(c,w,h,[[0,'#182842'],[.55,'#303c5d'],[1,'#8b6b83']]);c.globalAlpha=1;
 }
 if(!stationary){
   const wind=.32*fade((t-4)/7)+.1*fade((t-14)/9)+.64*fade((t-32.8)/3.7);
   weather(c,w,h,t,{petals:(.29*spring)*(1-fadeOut*.52),wind,intensity:.78+.67*dying+.77*Math.exp(-((t-35)**2)),opacity:(1-dying*.81)*(1-fadeOut*.26)});
   if(t>31&&t<38 || t>53&&t<57){
      let bloom=Math.exp(-(((t-35)/.54)**2))+.49*Math.exp(-(((t-55)/.37)**2));
      if(bloom>.002){
       c.globalAlpha=bloom;
       halo(c,.5*w,.29*h,Math.max(w,h)*.74,'#ffffffff','#fffef16a');
       c.fillStyle='#fff6ecb9';c.fillRect(0,0,w,h);c.globalAlpha=1;
      }
   }
 }
}
function lettering(c,w,h,t,font,stationary=false){
 const i=Math.min(13,Math.floor(t/5)), last=i===13,u=t-i*5,portrait=w/h<1.04;
 let a=stationary?1:fade((u-.25)/.67)*fade((5-u-.03)/.55);
 if(a===0)return;
 const size=last?Math.min(w*.098,h*.091):Math.min(w*.048,h*(i===11?.054:.043));
 const y=(last?.472:(portrait?.746:.806))*h;
 c.save();
 c.globalAlpha=a;c.translate(w/2,y+(stationary?0:size*.24*(1-fade(u/1.3))));
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';
 c.font=size+'px "'+font+'"';c.letterSpacing=(last?.025:.039)*size+'px';
 c.shadowColor='#090e23bf';c.shadowBlur=size*.32;c.shadowOffsetY=size*.06;
 if(last){
   c.fillText('봄을 기다리는 의미',0,0);
   c.shadowBlur=0;c.font=size*.32+'px "'+font+'"';c.fillStyle='#f9e8ed';c.letterSpacing=size*.14+'px';
   c.fillText('은 겨 울',0,size*1.24);
   glint(c,0,-size*1.1,size*.17);
 }else{
  const lines=scenes[i];
  const ab=-size*(lines.length-1)*.81;
  const yy=ab-size*1.14;
  c.save();c.shadowBlur=0;c.fillStyle='#ffffff9c';
  c.fillRect(-size*1.48,yy,size*1.18,Math.max(1,h/980));
  c.fillRect(size*.3,yy,size*1.18,Math.max(1,h/980));
  glint(c,0,yy,size*.166);c.restore();
  lines.forEach((txt,j)=>{
   const delay=stationary?1:fade((u-.26-j*.26)/.75);
   c.globalAlpha=a*delay;c.fillStyle=i===11?'#fff4f2':'#ffffff';
   c.fillText(txt,0,ab+size*(j*1.62+(1-delay)*.16),w*.918);
  })
 }
 c.restore();
}
return {frame,lettering,weather,scenes,shots};
})();
if(typeof module!=='undefined')module.exports=Film;
