(()=>{
const localTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',hourCycle:'h23',weekday:'short'});
const id=x=>document.getElementById(x),night=id('nightCall'),scene=id('scene');
if(night){
 id('courier').onclick=()=>{const note=id('nightSlip');note.hidden=!note.hidden;id('courier').setAttribute('aria-expanded',String(!note.hidden))};
}
function clock(){
 const now=new Date(),parts=localTime.formatToParts(now),value=k=>parts.find(p=>p.type===k).value;
 document.documentElement.classList.toggle('thursday',value('weekday')==='Thu');
 if(night){
   night.hidden=value('hour')!=='00';
   if(night.hidden){id('nightSlip').hidden=true;id('courier').setAttribute('aria-expanded','false')}
 }
 if(scene&&window.Astronomy&&id('phaseNote'))drawMoon(now);
}
const tower=!!id('view');
const cx=tower?790:1472,cy=tower?232:145,r=tower?86:28;
if(scene&&id('phaseNote')&&!scene.closest('[hidden]')){
 const sky=document.createElementNS('http://www.w3.org/2000/svg','svg');
 sky.setAttribute('viewBox','0 0 1536 1024');sky.setAttribute('aria-hidden','true');sky.classList.add('skyLayer');
 const blue=tower?'#343064':'#22437a',pink=tower?'#9362a3':'#4783c9';
 const bars=tower?'<path d="M805 162L805 338" stroke="#2d1a26" stroke-width="6"/><path d="M803 162V338" stroke="#a76f52" stroke-width="1.4"/>':'<path d="M1484 97V211M1484 138L1505 133" stroke="#101530" stroke-width="5"/>';
 const stars=Array.from({length:56},(_,i)=>'<circle cx="'+(cx+Math.sin(i*7)*r*1.25)+'" cy="'+(cy+Math.cos(i*2.3)*r*1.18)+'" r="'+(i%4+1)*r/220+'" fill="#ffe1ac" opacity=".76"/>').join('');
 const marks=Array.from({length:33},(_,i)=>'<circle cx="'+(cx+Math.cos(i*81)*r*.72)+'" cy="'+(cy+Math.sin(i*5)*r*.72)+'" r="'+(i%8+1)*r/58+'" fill="#b17755" opacity=".11"/>').join('');
 sky.innerHTML='<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="'+blue+'"/><stop offset="1" stop-color="'+pink+'"/></linearGradient><radialGradient id="halo"><stop stop-color="#fff0bc" stop-opacity=".66"/><stop offset="1" stop-color="#ffdaa4" stop-opacity="0"/></radialGradient><radialGradient id="shell"><stop stop-color="#fffde3"/><stop offset="1" stop-color="'+(tower?'#ffdda3':'#c6e4ff')+'"/></radialGradient><clipPath id="lit"><path id="phasePath"/></clipPath><clipPath id="pane"><path d="'+(tower?'M705 147L740 129L783 111L810 153L816 138L888 144L898 320L710 320Z':'M1434 113Q1474 67 1505 115L1505 191L1434 191Z')+'"/></clipPath><clipPath id="passage"><path d="'+(tower?'M668 297H904V531H668Z':'M1357 259L1505 230V453L1357 451Z')+'"/></clipPath></defs>'+
 '<g clip-path="url(#pane)"><circle cx="'+cx+'" cy="'+cy+'" r="'+(r+4)+'" fill="url(#dusk)"/>'+stars+'</g>'+
 '<circle id="glowMoon" cx="'+cx+'" cy="'+cy+'" r="'+r*1.55+'" fill="url(#halo)"/>'+
 '<circle id="darkMoon" cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+blue+'"/>'+
 '<g clip-path="url(#lit)"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#shell)"/>'+marks+'</g>'+bars+
 '<g clip-path="url(#passage)"><g id="walker" class="shade"><g fill="#100f20"><path d="M-30 19L-23 -3L16 -3L24 18L39 23L34 27H-43Z"/><path d="M-21 26H23L24 37L31 44L23 46L18 59L6 60L7 68L31 77L51 143L38 150L29 116L40 211L-58 211L-39 101L-55 146L-67 140L-40 77L-13 65Z"/><path d="M-32 55L14 63L-31 91Z"/></g><path d="M-29 65L-2 111L11 77" stroke="#544052" stroke-width="3" fill="none"/></g></g>';
 scene.append(sky);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function pass(){
   if(document.hidden||!id('walker'))return;
   const x=tower?617:1310,y=tower?377:314,delta=tower?341:240;
   id('walker').animate([0,.19,.41,.55,.76,1].map((v,i)=>({transform:'translate('+(x+v*delta)+'px,'+(y+(i%2)*3)+'px) scale('+(tower ? .82 : .73)+')',opacity:i===0||i===5?0:.89})),{duration:tower?6900:5800,easing:'linear'});
   const note=id('phaseNote');note.dataset.passing='1';
   note.textContent='Paltolu adam…  ·  Zihnimde Saklı Sandıklarım';
   setTimeout(()=>{delete note.dataset.passing;clock()},tower?6900:5800);
 }
 function chance(){
   if(!reduce.matches&&!document.hidden&&Math.random()<.12){
     const viewport=(id('view')||id('window')).getBoundingClientRect(),bounds=scene.getBoundingClientRect();
     const px=bounds.left+bounds.width*(tower ? .5 : .93);
     if(px>=viewport.left&&px<=viewport.right&&viewport.bottom>0&&viewport.top<innerHeight)pass()
   }
 }
 setTimeout(chance,5500);setInterval(chance,85000);
}
function drawMoon(date){
 if(!id('phasePath'))return;
 const a=Astronomy.MoonPhase(date),light=Astronomy.Illumination('Moon',date).phase_fraction;
 const names=['Yeni ay','Büyüyen hilal','İlk dördün','Büyüyen şişkin ay','Dolunay','Küçülen şişkin ay','Son dördün','Küçülen hilal'];
 const phase=names[Math.round(a/45)%8];
 const side=a<=180?1:-1;
 const line=[];
 for(let i=0;i<=80;i++){let t=i*Math.PI/80;line.push([cx+side*r*Math.sin(t),cy-r*Math.cos(t)])}
 for(let i=80;i>=0;i--){let t=i*Math.PI/80;line.push([cx+side*(1-2*light)*r*Math.sin(t),cy-r*Math.cos(t)])}
 id('phasePath').setAttribute('d','M'+line.map(p=>p.join(' ')).join('L')+'Z');
 id('darkMoon').setAttribute('opacity',.42+.45*light);
 id('glowMoon').setAttribute('opacity',light*.95);
 if(!id('phaseNote').dataset.passing)id('phaseNote').textContent=phase+'  ·  %'+Math.round(light*100)+' aydınlık';
 scene.style.setProperty('--moonlight',light);
}
function tick(){clock();setTimeout(tick,60000-Date.now()%60000)}tick();
document.addEventListener('visibilitychange',clock);window.addEventListener('pageshow',clock);
})();
