(function(){
var d=document,R=d.documentElement,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
/* menu */
var n=$('#nav'),t=$('.nav-toggle');
function menu(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'Close menu':'Open menu');d.body.style.overflow=o?'hidden':''}
t.addEventListener('click',function(){menu(!n.classList.contains('open'))});
$$('.nav-links a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){menu(false);t.focus()}});
addEventListener('resize',function(){if(innerWidth>768&&n.classList.contains('open'))menu(false)});
/* the wall */
var stage=$('.stage');
if(stage&&R.classList.contains('cine')){
 if(!window.gsap||!window.ScrollTrigger){R.classList.remove('cine')}
 else{
  gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
  var face=$('.f'),low=$('.low'),end=$('.end'),top=$('.top'),lip=$('.lip'),nose=$('.nose'),S={a:0,f:0,p:0},G;
  face.classList.add('p');
  /* corners of the real pony wall, in the photo's own 960 x 965 pixels. Its eye line is y 308. */
  var skin=$('.skin'),grain=$('.grain'),room=$('.room'),trim=$('.trim'),EY=308,real={end:[[774,536],[831,536],[831,1028],[774,1028]],
   lip:[[752,517],[838,522],[960,423],[960,442],[838,537],[757,536]],
   nose:[[826,536],[836,536],[836,1028],[826,1028]],
   top:[[752,518],[780,496],[823,496],[960,407],[960,424],[838,523]]};
  function size(){var W=stage.clientWidth,H=stage.clientHeight,k=H/965,tall=matchMedia('(max-aspect-ratio:5/4)').matches,x,y=0;
   if(tall)k=Math.max(k,W/960);
   else{k=Math.max(k,Math.min(W*2/3/960,k*1.2));y=-(965*k-H)*.45}
   x=W-960*k;                              /* the photo ends flush with the right edge of the screen */
   G={W:W,H:H,k:k,x:x,y:y,L:W/3,M:tall?W/3:x,x0:tall?x:0,E:parseFloat(getComputedStyle($('.wall')).marginLeft)};
   stage.style.setProperty('--pw',960*k+'px');stage.style.setProperty('--py',y+'px');stage.style.setProperty('--col',Math.max(0,x)+'px');stage.style.setProperty('--slip',(G.M-G.L)+'px');
   for(var q in real)G[q]=real[q].map(function(p){return[x+p[0]*k,y+p[1]*k]})}
  function mix(a,b,f){return a+(b-a)*f}
  function poly(a,b,f){return'polygon('+a.map(function(p,i){return mix(p[0],b[i][0],f).toFixed(1)+'px '+mix(p[1],b[i][1],f).toFixed(1)+'px'}).join(',')+')'}
  /* lay a 100 x 100 sheet over four corners, in true perspective */
  function lay(p){var x0=p[0][0],y0=p[0][1],x1=p[1][0],y1=p[1][1],x2=p[2][0],y2=p[2][1],x3=p[3][0],y3=p[3][1],
   a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,e=y1-y2,h=y3-y2,i=y0-y1+y2-y3,D=a*h-b*e,g=(c*h-b*i)/D,j=(a*i-c*e)/D;
   return'matrix3d('+[(x1-x0+g*x1)/100,(y1-y0+g*y1)/100,0,g/100,(x3-x0+j*x3)/100,(y3-y0+j*y3)/100,0,j/100,0,0,1,0,x0,y0,0,1].map(function(n){return n.toFixed(8)}).join(',')+')'}
  function draw(){var g=G,k=g.k,W=g.W,f=S.f,Y=function(v){return g.y+v*k},
   pan=S.p,L=mix(g.L,g.M,pan),C=L+g.E,
   t=-90+626*S.a,                           /* top of the wall at its near corner, in photo pixels */
   u=Math.max(0,Math.min(1,(S.a-.45)/.55)),m=.06+(.4167-.06)*u*u*(3-2*u), /* how far the far end leans to the eye line */
   far=t+(EY-t)*m,v=Math.max(0,(f-.72)/.28),low1=mix(990,728,v*v*(3-2*v)), /* the base meets the floor only as the wall lands */
  s=Math.max(0,(t-EY)/228)*21,sf=s*(1-m*.4),
   A=mix(C,g.x+831*k,f),y=Y(t),r=Y(far),b=Y(low1),B=Y(1028),o=20*k,ln=19*k,lf=19*k,
   q=[[A,y],[W,r],[W,b],[A,B]];
   room.style.transform='translate3d('+mix(g.x0,g.x,pan).toFixed(1)+'px,0,0)';
   low.style.pointerEvents=S.a>.85?'none':'';
   end.style.clipPath=poly([[L,y],[C,y],[C,B],[L,B]],g.end,f);
   nose.style.clipPath=poly([[C-5*k,y],[C+5*k,y],[C+5*k,B],[C-5*k,B]],g.nose,f);
   face.style.clipPath=poly(q,q,0);
   skin.style.transform=lay(q);
   trim.style.clipPath=poly([[A,B],[W,b],[W,b+15*k],[A,B+42*k]],[[A,B],[W,b],[W,b+15*k],[A,B+42*k]],0);
   lip.style.clipPath=poly([[L-o,y-ln],[C+7*k,y-ln],[W,r-lf],[W,r+k],[C+7*k,y+k],[L-o,y]],g.lip,f);
   top.style.clipPath=poly([[L-o,y-ln+1],[L-o+20*k,y-ln-s*k],[C,y-ln-s*k],[W,r-lf-sf*k],[W,r-lf+1],[C+7*k,y-ln+1]],g.top,f);
   grain.style.opacity=1-Math.min(1,f*1.6)}
  size();draw();
  var tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.open',start:'top top+='+(parseFloat(getComputedStyle(stage).top)||0),end:'bottom bottom',scrub:.35,invalidateOnRefresh:true,onRefresh:function(){size();draw()}},onUpdate:draw})
   .to(S,{p:1,duration:.56,ease:'sine.inOut'},.01)
   .to(S,{a:1,duration:G.x0===G.x?1:.86,ease:'sine.inOut'},G.x0===G.x?.04:.19)
   .fromTo('.stage .said',{opacity:0},{opacity:1,duration:.1},.1)
   .fromTo('.cast',{opacity:1},{opacity:0,duration:.3},.02)
   .fromTo('.shade',{opacity:.06},{opacity:0,duration:.9},.15)
   .to('.wall h1',{opacity:0,duration:.1},.92)
   .to(low,{opacity:0,duration:.14},.8)
   .fromTo('.here',{autoAlpha:0},{autoAlpha:1,duration:.12},.96)
   .to('.here',{autoAlpha:0,duration:.1},1.56)
   .to(S,{f:1,duration:.62,ease:'power2.inOut'},1.6)
   .to([end,nose,top,lip,face,trim],{opacity:0,duration:.14},2.22)
   .to({},{duration:.18});
  stage.addEventListener('focusin',function(e){if(!e.target.matches(':focus-visible'))return;var up=e.target.closest('.low'),q=tl.scrollTrigger;scrollTo({top:up?0:q.end,behavior:'instant'});ScrollTrigger.update();var w=q.getTween();if(w)w.progress(1)});
  if(d.fonts)d.fonts.ready.then(function(){ScrollTrigger.refresh()});
 }}
/* the picker: the old photo comes down, the match is behind it */
var pick=$('.pick');
if(pick){
 var M={bath:['bathroom',[
   ['slide',1000,'A shower with white tile and a clear glass door that slides on a rail, beside a dark wood vanity','Ryan built this one with a glass door that slides, so nothing swings out into the room.','the shower with the sliding glass door'],
   ['tub',1330,'A white freestanding tub in pale marble-look tile, with an arched window and a lit chandelier','Pale tile around an arched window, and a light hung right over the tub.','the white tub by the arched window'],
   ['green',1200,'A floating wood vanity with a round mirror on glossy deep green tile','Deep green tile to the ceiling, a round mirror and a wood vanity that floats off the floor.','the green tile with the floating wood vanity'],
   ['bars',1000,'A wide white-tiled shower with a fixed glass panel, grab bars and a hand shower','A wide way in, bars where a hand goes, a hand shower and a shelf set into the wall.','the shower with the grab bars']]],
  kitchen:['kitchen',[
   ['lowwall',1000,'A white kitchen counter with a low tiled wall that opens to the next room','The wall behind this counter stops low, so the kitchen looks out into the next room.','the kitchen with the low wall'],
   ['range',1500,'White cabinets, pale square tile, a steel range and a window onto the street','White cabinets, pale tile and brass pulls, with the window left clear beside the range.','the white kitchen with the brass pulls'],
   ['sink',1200,'A white apron-front sink with a brass faucet, set in dark wood cabinets','An apron-front sink, a brass faucet and a stone-look slab up the wall in place of small tile.','the apron-front sink with the brass faucet'],
   ['pantry',1440,'A long counter with dark wood drawers below and white cabinets and open shelves above','One long counter, deep drawers under it, and open shelves where a hand can reach.','the long counter with the drawers']]],
  yard:['yard',[
   ['deck',1500,'A composite-look deck with curved black metal railing beside a house','Slim black railing around this deck, so you still see the lawn through it.','the deck with the black railing'],
   ['fence',1280,'A new cedar-colored fence with an open lattice along the top','Solid boards below and an open pattern along the top, so light still gets through this fence.','the wood fence with the open top'],
   ['doors',1500,'A garage with wide wood sliding doors and wood shingles in the gable','Wide wood doors that slide on a rail, under new-looking shingles in the gable.','the garage with the sliding wood doors'],
   ['steps',1500,'A deck with wide steps and a wood rail on both sides','Wide steps straight up to the deck, with a rail on both sides.','the deck with the wide steps']]]};
 M.yard[1][2][3]='Wide wood doors that slide on a rail, with wood shingles above them.';
 var frame=$('.frame'),cap=$('.cap'),send=$('.send'),mail=$('.mail'),feels=$$('.feels span').map(function(s){return s.textContent}),msg,box=$('.write textarea'),last='';
 var line=function(){var r=M[pick.room.value],i=+pick.feel.value;return{r:r,m:r[1][i],s:'My '+r[0]+' feels '+feels[i]+'. I like '+r[1][i][4]+' on your site.'}};
 var links=function(){var l=line();msg=l.s;mail.href='mailto:homepro@nwi.net?subject='+encodeURIComponent('My '+l.r[0])+'&body='+encodeURIComponent(l.s+'\n\nIt is about ___ by ___ feet. What has to stay: ___')};
 var show=function(){var l=line(),m=l.m,o=frame.lastElementChild,p=d.createElement('picture'),big=innerWidth>900||devicePixelRatio>2?Math.min(m[1],1000):800;
  if(!d.createElement('canvas').toDataURL)return;
  var w=[1000,1200,800].filter(function(x){return x<=m[1]&&(x>=big||x==800)&&!(x==1000&&m[1]!=1000)})[0];
  p.innerHTML='<source type="image/avif" srcset="assets/'+m[0]+'-'+w+'.avif"><img alt="" width="800" height="800" src="assets/'+m[0]+'-'+w+'.webp">';
  var im=p.lastChild;im.alt=m[2];cap.textContent=m[3];links();frame.insertBefore(p,frame.firstChild);
  $$('picture',frame).slice(1).forEach(function(q){
   var go=function(){if(!q.animate||!R.classList.contains('cine')){q.remove();return}
    q.firstElementChild.nextElementSibling.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(100% 0 0 0)'}],{duration:650,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).onfinish=function(){q.remove()}};
   (im.decode?im.decode():Promise.resolve()).then(go,go)})};
 pick.addEventListener('change',show);links();
 send.addEventListener('click',function(){if(!box.value.trim()||box.value===last){box.value=msg+' ';last=box.value}});
}
/* form and phone bar */
var w=$('.write');if(w)w.addEventListener('submit',function(e){e.preventDefault();$('.note').textContent='This is a preview, so the form is not connected yet. Call 509-679-4183.'});
var bar=$('.bar'),go=$('#go'),st=$('.stage');
if(bar){var tick=0,upd=function(){tick=0;var g=go?go.getBoundingClientRect().top:1e9,f=$('.match .acts'),a=f&&f.getBoundingClientRect();bar.classList.toggle('off',scrollY<innerHeight*(st?1:.4)||g<innerHeight*.75)};
 addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(upd)},{passive:true});upd()}
})();
