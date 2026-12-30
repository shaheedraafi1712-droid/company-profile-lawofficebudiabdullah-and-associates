const P=Array.from({length:11},(_,i)=>'gambar/halaman-'+(i+1)+'.jpg'),book=document.getElementById('book'),L=[],M=5;
const prev=document.getElementById('prev'),next=document.getElementById('next'),play=document.getElementById('play'),pageLabel=document.getElementById('page-label'),share=document.getElementById('share');
let n=0,t=null;
for(let i=0;i<6;i++){const l=document.createElement('div');l.className='leaf';
for(let s=0;s<2;s++){const k=2*i+s,f=document.createElement('div');f.className='face'+(s?' b':'');if(P[k])f.innerHTML='<img src="'+P[k]+'" alt="Halaman '+(k+1)+'">';l.appendChild(f)}
l.style.zIndex=6-i;book.appendChild(l);L.push(l)}
function go(x){x=Math.max(0,Math.min(M,x));L.forEach((l,i)=>{const f=i<x;if(f!==l.classList.contains('f')){l.style.zIndex=20;l.classList.toggle('f',f);clearTimeout(l.t);l.t=setTimeout(()=>l.style.zIndex=i<n?i+1:6-i,900)}});
n=x;book.style.transform=n?'none':'translateX(-25%)';prev.disabled=!n;next.disabled=n==M;
pageLabel.textContent=n===0?'Sampul':(n===M?'Halaman terakhir':'Halaman '+(n*2+1)+'–'+Math.min(n*2+2,11))}
function stop(){clearInterval(t);t=null;play.textContent='▶ Putar otomatis'}
prev.onclick=()=>{stop();go(n-1)};next.onclick=()=>{stop();go(n+1)};
play.onclick=()=>{if(t)return stop();go(n==M?0:n+1);play.textContent='Ⅱ Jeda';t=setInterval(()=>{go(n==M?0:n+1)},3500)};
share.onclick=async()=>{const data={title:document.title,text:'Company Profile Law Office of Budi Abdullah & Associates',url:location.href};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);share.textContent='✓ Link disalin';setTimeout(()=>share.textContent='↗ Bagikan',1800)}}catch(e){}};
let sx=null,sw=false;book.onpointerdown=e=>{sx=e.clientX;sw=false};
book.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40){sw=true;stop();go(n+(e.clientX<sx?1:-1))}sx=null};
book.onclick=e=>{if(sw)return;stop();go(n+(!n||e.clientX>innerWidth/2?1:-1))};
onkeydown=e=>{if(e.key=='ArrowRight'){stop();go(n+1)}if(e.key=='ArrowLeft'){stop();go(n-1)}};
go(0);
