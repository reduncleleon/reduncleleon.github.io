const iot='IEEE Internet of Things Journal'
const papers=[
 ['IEEE IoTJ',2026,'RespLoc: Static Device-Free Human Localization With Wi-Fi Respiration Signal','Jiancheng Chen, Weiping Ge, Renrui Tan, Sheng Chen, Xinyu Tong, Keqiu Li',iot,'10.1109/JIOT.2026.3690684'],
 ['ACM IMWUT',2025,'MetaTrack: Enabling Wi-Fi Device Free Tracking in Complex Scenarios','Xuanqi Meng, Weiping Ge, Yichen Tian, Xinyu Tong, Xiulong Liu, Xin Xie, Wenyu Qu','Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies','10.1145/3770686'],
 ['IEEE TMC',2024,'NNE-Tracking: A Neural Network Enhanced Framework for Device-Free Wi-Fi Tracking','Xinyu Tong, Weiping Ge, Yichen Tian, Zijuan Liu, Xiulong Liu, Wenyu Qu','IEEE Transactions on Mobile Computing','10.1109/TMC.2024.3357569'],
 ['IEEE IoTJ',2023,'CrossTrack: Device-Free Cross-Link Tracking With Commodity Wi-Fi','Weiping Ge, Yichen Tian, Xiulong Liu, Xinyu Tong, Wenyu Qu, Zhenzhe Zhong, Haojie Chen',iot,'10.1109/JIOT.2023.3278286']
]
const rankings={
 'IEEE IoTJ':'<a class="rank sci" href="https://lib.nbt.edu.cn/subject/indexed/paper_print.php?sid=13170&amp;son=if&amp;whatdb=scie" title="IEEE Internet of Things Journal · JCR 2025 · JIF Q1" data-zh="SCI 一区">SCI Q1</a>',
 'ACM IMWUT':'<a class="rank" href="https://www.ccf.org.cn/Academic_Evaluation/HCIAndPC/zgjsjxhtjgjxshy/al/2017-04-25/592133.shtml">CCF A</a>',
 'IEEE TMC':'<a class="rank" href="https://www.ccf.org.cn/c/2017-03-13/586231.shtml">CCF A</a>'
}
document.querySelector('#list').innerHTML=papers.map(([venue,year,title,authors,journal,doi],i)=>`
<article class="paper"><div>
<div class="meta">${rankings[venue]}<b title="${journal}">${venue}</b> ${year}</div>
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


if (!CSS.supports('animation-timeline: scroll()')) {
  const updateTint = () => {
    const root = document.documentElement;
    root.style.setProperty('--tint', scrollY / Math.max(1,root.scrollHeight - innerHeight));
  };
  addEventListener('scroll', updateTint, {passive:true});
  new ResizeObserver(updateTint).observe(document.documentElement);
}
