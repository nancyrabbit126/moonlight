const paths={moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12ZM17 2v8m-4-4h8',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',pic:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M15 9a1 1 0 1 0 2 0 1 1 0 1 0-2 0',home:'M3 11l9-8 9 8M5 10v11h14V10',eye:'M2 12Q12-3 22 12 12 27 2 12M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5L5 19'}
function icon(n){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(el=>{el.insertAdjacentHTML('afterbegin',icon(el.dataset.i));if(el.tagName=='B')el.style.display='flex'})
let pos=0,g=0,sz=0,N=pages.length,imgs=[...new Set(pages.map(x=>x[0]))],pre=new Image()
try{pos=Math.max(0,Math.min(N-1,Number(localStorage.moon17)||0))}catch{}
bar.max=N-1
function back(){home.hidden=false;reader.hidden=true;begin.textContent=pos?'继续阅读':'开始阅读'}
back()
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{document.querySelector('#home button').hidden=true}}
if(!document.fullscreenEnabled)document.querySelector('#home button').hidden=true
function urlFor(k){return (k[0]<='i'?'01/':'02/')+k+'.webp'}
const loadPic=(k)=>{
 const url=urlFor(k)
 if(art.getAttribute('src')===url)return
 const pic=pre.getAttribute('src')===url?pre:new Image()
 if(!pic.src)pic.src=url
 function paint(){if(pages[pos][0]===k){art.src=url;fog.style.backgroundImage='url('+url+')'}}
 if(pic.decode)pic.decode().then(paint,paint)
 else if(pic.complete)paint()
 else pic.onload=paint
}
pre.fetchPriority='low'
pre.src=urlFor(pages[pos][0])
function read(i){
 pos=Math.max(0,Math.min(N-1,i));let [key,t,ch]=pages[pos]
 menuBox.hidden=light.hidden=home.hidden=true;reader.hidden=false;reader.className=''
 loadPic(key)
 copy.textContent=t;copy.scrollTop=0
 chapter.textContent=(ch==16?'番外':'第'+(ch+1)+'章')+' · '+chapters[ch][0]
 count.textContent=(pos+1)+' / '+N;bar.value=pos;prev.disabled=!pos;next.textContent=pos===N-1?'完结 · 封面':'下页 ›'
 let j=pos+1;while(j<N&&pages[j][0]==key)j++;if(j<N&&!navigator.connection?.saveData&&pre.getAttribute('src')!==urlFor(pages[j][0])){pre=new Image();pre.fetchPriority='low';pre.src=urlFor(pages[j][0])}
 try{localStorage.moon17=pos}catch{}
}
function font(){sz=(sz+1)%3;copy.style.fontSize=['','22px','26px'][sz]}
function move(d){if(reader.className)return hide();if(pos+d>=N)return back();read(pos+d)}
function hide(){reader.classList.toggle('clear')}
function turn(){
 if(!reader.className && copy.scrollTop+copy.clientHeight+3<copy.scrollHeight){copy.scrollTop+=Math.max(30,copy.clientHeight-36);return}
 move(1)
}
stage.onclick=turn;panel.onclick=e=>{if(!e.target.closest('#controls'))turn()}
function menu(type){
 menuBox.hidden=false;cat.className=type?'':'chosen';gal.className=type?'chosen':''
 list.className=type?'grid':'';list.replaceChildren()
 ;(type?imgs:chapters).forEach((a,i)=>{
 let b=document.createElement('button')
 if(type){b.innerHTML='<img loading="lazy" decoding="async" src="'+urlFor(a)+'" alt="插画 '+(i+1)+'">';b.onclick=()=>show(i)}
 else{b.className='ch'+(pages[pos][2]===i?' chosen':'');b.innerHTML='<span>'+(i===16?'番外':String(i+1).padStart(2,'0'))+'</span>'+a[0]+icon('right');b.onclick=()=>read(a[1])}
 list.append(b)
 });list.scrollTop=0
 if(!type)list.querySelector('.chosen').scrollIntoView({block:'nearest'})
}
function show(i){g=(i+imgs.length)%imgs.length;big.src=urlFor(imgs[g]);light.hidden=false;locate.textContent='跳至剧情 · '+(g+1)+' / '+imgs.length}
function jump(){read(pages.findIndex(x=>x[0]==imgs[g]))}
document.addEventListener('keydown',e=>{
 if(!light.hidden){if(e.key==='Escape')light.hidden=true;else if(e.key.startsWith('Arrow'))show(g+(e.key==='ArrowLeft'?-1:1));return}
 if(!menuBox.hidden){if(e.key==='Escape')menuBox.hidden=true;return}
 if(reader.hidden)return
 if(e.key==='Escape')return reader.className?hide():back()
 if(e.key===' '&&e.target.tagName==='BUTTON')return
 if(['ArrowLeft','ArrowRight',' '].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
})
