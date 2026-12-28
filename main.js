const signal=document.querySelector('#signal')
signal.setAttribute('preserveAspectRatio','none')
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const point=(x,t)=> {
  const hill=(center,width)=>Math.exp(-(((x-center)/width)**2))
  const y=240+95*t-155*hill(410+235*t,102)+66*hill(615+210*t,115)
    -96*hill(80+195*t,107)+38*Math.sin(x/80+t*4)
  return [x,y.toFixed(2)]
}
signal.innerHTML=`<defs><pattern id="dots" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#459a9c" opacity=".21"/></pattern></defs>
<path fill="url(#dots)" d="M0 0h760v430H0z"/>
<g fill="none" stroke="#078f91">
${range(56,i=>`<polyline opacity="${.29+.32*Math.sin(Math.PI*i/55)}" stroke-width=".85" points="${range(191,j=>point(j*4,i/55)+' ')}"/>`)}
${range(86,i=>`<polyline opacity=".22" stroke-width=".75" points="${range(56,j=>point(i*10-j*1.6,j/55)+' ')}"/>`)}
</g>`+[[284,.32],[440,.16],[536,.65],[656,.93],[370,.84],[721,.38]].map(([x,t])=>{
 const [,y]=point(x,t)
 return `<g transform="translate(${x} ${y})"><circle r="14" fill="#128f92" opacity=".13"/><circle r="5.5" fill="#00888a" stroke="white" stroke-width="2"/></g>`
}).join('')

const iot='IEEE Internet of Things Journal'
const papers=[
 ['IEEE IoTJ',2026,'RespLoc: Static Device-Free Human Localization With Wi-Fi Respiration Signal','Jiancheng Chen, Weiping Ge, Renrui Tan, Sheng Chen, Xinyu Tong, Keqiu Li',iot,'10.1109/JIOT.2026.3690684'],
 ['ACM IMWUT',2025,'MetaTrack: Enabling Wi-Fi Device Free Tracking in Complex Scenarios','Xuanqi Meng, Weiping Ge, Yichen Tian, Xinyu Tong, Xiulong Liu, Xin Xie, Wenyu Qu','Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies','10.1145/3770686'],
 ['IEEE TMC',2024,'NNE-Tracking: A Neural Network Enhanced Framework for Device-Free Wi-Fi Tracking','Xinyu Tong, Weiping Ge, Yichen Tian, Zijuan Liu, Xiulong Liu, Wenyu Qu','IEEE Transactions on Mobile Computing','10.1109/TMC.2024.3357569'],
 ['IEEE IoTJ',2023,'CrossTrack: Device-Free Cross-Link Tracking With Commodity Wi-Fi','Weiping Ge, Yichen Tian, Xiulong Liu, Xinyu Tong, Wenyu Qu, Zhenzhe Zhong, Haojie Chen',iot,'10.1109/JIOT.2023.3278286']
]
function diagram(i){
 const node=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="currentColor" stroke="white" stroke-width="1.4"/>`
 const router=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-13 -12Q0 -24 13 -12M-9 -8Q0 -16 9 -8M-5 -4Q0 -9 5 -4" stroke-width="2.3"/>${node(0,1)}</g>`
 const art=[
 `${router(32,70)}${router(188,70)}
 ${range(5,k=>`<ellipse cx="110" cy="70" rx="${72+k*4}" ry="${15+k*7}" opacity=".34"/>`)}
 <circle cx="110" cy="41" r="9" fill="#196573"/><path fill="#196573" d="M104 54q-10 2-10 14v16h6l2 32h6l2-27 2 27h6l2-32h6V68q0-12-10-14Z"/>
 <path stroke="white" stroke-width="2" d="M96 71h7l3-5 5 12 4-9 3 2h6"/>`,
 `<g stroke-width="4" stroke="#93b6c9"><path d="M25 52V22H95M124 22H195V114H140M25 77V114H110M69 22V56H96M145 22V68H166M77 86H120V65"/></g>
 <path stroke-width="2.5" stroke-dasharray="4 5" d="M43 43Q32 88 58 95T92 71Q110 67 117 47T134 71Q140 96 174 94"/>${node(43,43)}${node(92,71)}${node(174,94)}`,
 range(3,j=>range(4,k=>range(4,m=>`<path opacity=".42" d="M${38+j*48} ${25+k*26}L${86+j*48} ${25+m*26}"/>`)))+range(4,j=>range(4,k=>node(38+j*48,25+k*26))),
 `${range(6,k=>`<ellipse cx="110" cy="70" rx="87" ry="${5+k*5}" transform="rotate(${k%2?27:-27} 110 70)" opacity=".48"/>`)}
 ${node(33,31)}${node(187,31)}${node(33,109)}${node(187,109)}
 <path d="M63 117C119 103 83 45 150 21" stroke-dasharray="5 4" stroke-width="3"/>`
 ]
 return `<svg aria-hidden="true" class="diagram" viewBox="0 0 220 140" style="color:${i%2?'#316e9c;background:#eef4fa':'#008684'}" fill="none" stroke="currentColor" stroke-linecap="round">${range(11,k=>`<path opacity=".08" d="M${k*20} 0v140M0 ${k*20}h220"/>`)}${art[i]}</svg>`
}
document.querySelector('#list').innerHTML=papers.map(([venue,year,title,authors,journal,doi],i)=>`
<article class="paper">${diagram(i)}<div>
<div class="meta"><b title="${journal}">${venue}</b> ${year}</div>
<h3><a href="https://doi.org/${doi}">${title}</a></h3>
<p>${authors.replace('Weiping Ge','<strong>Weiping Ge</strong>')}</p>
<div class="actions"><a href="https://doi.org/${doi}"><svg viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8"/></svg><span data-zh="论文">Paper</span></a>
<button aria-expanded="false" aria-controls="bib${i}"><span aria-hidden="true">{ }</span> BibTeX</button></div>
<pre hidden id="bib${i}">@article{${authors.split(',')[0].split(' ').pop().toLowerCase()}${year}${title.split(':')[0].toLowerCase()},
  title = {{${title}}},
  author = {${authors.replaceAll(', ',' and ')}},
  journal = {${journal}},
  year = {${year}},
  doi = {${doi}}
}</pre></div></article>`).join('')
document.querySelectorAll('.actions button').forEach(button=>button.onclick=()=>{
 const pre=document.getElementById(button.getAttribute('aria-controls'))
 pre.hidden=!pre.hidden
 button.setAttribute('aria-expanded',!pre.hidden)
})
const lang=document.querySelector('#lang')
function translate(zh){
 document.documentElement.lang=zh?'zh-CN':'en'
 lang.querySelector('span').textContent=zh?'EN':'中文'
 document.querySelectorAll('[data-zh]').forEach(el=>{
   el.dataset.en??=el.textContent
   el.textContent=zh?el.dataset.zh:el.dataset.en
 })
}
lang.onclick=()=>translate(document.documentElement.lang==='en')
const links=[...document.querySelectorAll('nav a')]
function highlight(){
 const current=scrollY+innerHeight>=document.body.offsetHeight-2?links.at(-1):links.findLast(a=>document.querySelector(a.hash).getBoundingClientRect().top<135)
 links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',highlight,{passive:true})
highlight()
