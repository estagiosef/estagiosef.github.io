'use strict'
const online=SERVICO_VAGAS.startsWith('https://script.google.com/macros/s/') && SERVICO_VAGAS.endsWith('/exec')
const $=s=>document.querySelector(s)
const paths={
 cap:'M1.5 9 12 4l10.5 5L12 14 1.5 9ZM6 11.5V17q6 4.5 12 0v-5.5M22 10v7',
 company:'M2 21h20M4 21V4h10v17m0-12h6v12M8 8h2m-2 4h2m-2 4h2m7-3h.4m-.4 4h.4',
 plus:'M12 5v14M5 12h14',menu:'M3 5h18M3 12h18M3 19h18',close:'M6 6l12 12M18 6 6 18',
 case:'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM8 7V4q0-1 1-1h6q1 0 1 1v3M2 12q10 4 20 0M12 13v3',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15',
 external:'M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12q2 0 2-2v-4M14 3h7v7m0-7L11 13',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
 bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z',
 pin:'M12 22S4 15 4 10a8 8 0 1 1 16 0c0 5-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
 lock:'M6 10h12q2 0 2 2v8q0 1-2 1H6q-2 0-2-1v-8q0-2 2-2ZM7 10V7a5 5 0 1 1 10 0v3M12 14v3',
 mail:'M3 5h18v14H3ZM3 6l9 7 9-7',
 0:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
 1:'M4 20v-6h3v6ZM11 20V9h3v11ZM18 20V4h3v16ZM3 10l6-6 3 1 4-3',
 2:'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 3:'M3 6h4m4 0h10M7 4h4v4H7ZM3 17h10m4 0h4m-8-2h4v4h-4Z',
 4:'M2 19 12 3l10 16ZM3 12h12l7-4m-7 4 7 1',
 5:'M2 8l10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5'
}
const icon=(n,size=19)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const link=(k,label)=>'<a href="'+urls[k]+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'
const badge=(i,n=25)=>'<span class="badge c'+i+'">'+icon(i,n)+'</span>'
const modal=$('#modal'),inside=$('#inside')
function popup(label,title,body){
 inside.innerHTML='<div class="eyebrow">'+label+'</div><h2 id="modalTitle">'+title+'</h2>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('.close').focus({preventScroll:true})
}
modal.addEventListener('close',()=>inside.replaceChildren())
modal.addEventListener('click',e=>{
 const b=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close()
})
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i,el.dataset.i==='menu'?23:19))
document.querySelectorAll('[data-url]').forEach(el=>{el.href=urls[el.dataset.url];el.target='_blank';el.rel='noopener noreferrer'})
for (const [i,r] of unidades.entries()){
 const section=document.createElement('article')
 section.className='unit'
 section.innerHTML='<div><h3><a rel="noopener noreferrer" target="_blank" href="'+r.source+'">'+r.unit+icon('external',14)+'</a></h3><p>'+r.topic+'</p></div>'+
 '<div class="person"><strong>'+r.name+'</strong><p>'+r.role+'</p></div>'+
 '<button class="btn email" data-ac="unit" data-n="'+i+'" aria-label="Ver e-mail de '+r.name+'">'+icon('lock',16)+'Ver e-mail</button>'
 $(r.past?'#hosted':'#other').append(section)
}
function directoryItem(name,area,url,target,canal=''){
 const row=document.createElement('article')
 row.className='empresaEF'
 row.dataset.firma=name
 const content=document.createElement(url?'a':'div')
 if(url){content.target='_blank';content.rel='noopener noreferrer';content.href=url}
 content.innerHTML='<div><b>'+escapeText(name)+'</b><span>'+escapeText(area)+'</span></div>'+(url?icon('external',17):'')
 if(canal){
  const label=document.createElement('span')
  label.className='canalNacional'
  label.textContent=canal
  content.firstElementChild.append(label)
 }
 row.append(content)
 $(target).append(row)
}
for(const [name,area,url] of Object.values(locais)){
 if(area!=='#ufg')directoryItem(name,area,url,'#hosts')
}
for(const [name,area,url] of externos){
 directoryItem(name,area,url,'#regional')
}
for(const [name,area,url,canal] of nacionais){
 directoryItem(name,area,url,'#national',canal)
}
for(const [i,org] of contatosExternos.entries()){
 const article=document.createElement('article')
 article.dataset.firma=org.unit
 article.className='unit business'
 article.innerHTML='<div><h3><a href="'+org.source+'" target="_blank" rel="noopener noreferrer">'+escapeText(org.unit)+icon('external',14)+'</a></h3><p>'+escapeText(org.topic)+' · '+org.city+'</p></div>'+
 '<div class="person">'+org.role+'</div><button class="btn email" data-ac="company" data-n="'+i+'" aria-label="Ver e-mail de '+escapeText(org.unit)+'">'+icon('lock',16)+'Ver e-mail</button>'
 $('#regional').append(article)
}
$('#firmFilter').oninput=e=>{
 const word=plain(e.target.value)
 let total=0
 for(const section of document.querySelectorAll('.companyGroup')){
  const rows=[...section.querySelector('.directory').children]
  for(const r of rows){
   r.hidden=!plain(r.textContent).includes(word)||($('#soVigentes').checked&&r.dataset.direto!=='true')
   if(!r.hidden)total++
  }
  section.hidden=rows.every(r=>r.hidden)
  if(section.tagName==='DETAILS')section.open=!!word&&!section.hidden
 }
 $('#none').hidden=total>0
}
const views={inicio:'Início',vagas:'Vagas',empresas:'Empresas',ufg:'Na UFG',guia:'Guia de estágio',convenio:'Convênios',trajetorias:'Trajetórias'}
function route(){
 const hash=location.hash.slice(1)
 if(hash==='conteudo')return
 const current=Object.hasOwn(views,hash)?hash:'inicio'
 if(modal.open)modal.close()
 document.querySelectorAll('.page').forEach(s=>s.hidden=s.id!==current)
 for(const el of document.querySelectorAll('nav a')){if(el.hash==='#'+current)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')}
 $('.back').hidden=current==='inicio'
 $('#place').textContent=views[current]
 document.title=(current==='inicio'?'':views[current]+' · ')+'Estágios em Engenharia Física | IF · UFG'
 if(current==='inicio'&&hash==='contato')verify()
 if(hash!=='contato')$('#conteudo').focus({preventScroll:true})
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
const saved=new Set()
try{JSON.parse(localStorage.getItem('ef.vagas.v4')||'[]').forEach(id=>{if(vagas.some(v=>v.id===id))saved.add(id)})}catch{}
let onlySaved=false,expanded=false
areas.forEach(a=>$('#area').add(new Option(a,a)))
const periods=Object.keys(historico)
periods.slice().reverse().forEach(y=>$('#year').add(new Option(y,y)))
function meta(i){
 const v=vagas[i]
 return '<div class="meta"><span>'+icon('pin',16)+escapeText(v.cidade||v.modalidade)+'</span><span>'+icon('time',16)+escapeText(v.horas)+' h/semana</span></div>'
}
function showJobs(){
 $('#noJobs').hidden=!!vagas.length
 $('#jobPanel').hidden=!vagas.length
 $('#jobsDirectory').hidden=!vagas.length
 if(!vagas.length){$('#cards').replaceChildren();return}
 const focus=document.activeElement?.dataset?.ac==='save'?document.activeElement.dataset.n:null
 const [query,area,mode]=['#search','#area','#mode'].map(k=>$(k).value)
 const match=vagas.map((v,i)=>i).filter(i=>{
  const v=vagas[i]
  return (!onlySaved||saved.has(v.id))&&(!area||area===v.area)&&(!mode||mode===v.modalidade)&&plain([v.titulo,v.empresa,v.cidade,v.atividades,v.area].join(' ')).includes(plain(query))
 })
 const ids=expanded?match:match.slice(0,3)
 $('#cards').innerHTML=ids.map(i=>{
  const v=vagas[i],title=escapeText(v.titulo),on=saved.has(v.id)
  return '<article class="card"><div class="row"><div class="pair">'+badge(areas.indexOf(v.area)%6)+'<div><div class="company">'+escapeText(v.empresa)+'</div><span class="pill">'+escapeText(v.modalidade)+'</span></div></div>'+
  '<button class="mark" data-ac="save" data-n="'+i+'" aria-pressed="'+on+'" aria-label="'+(on?'Remover dos salvos':'Salvar vaga')+' · '+title+'">'+icon('bookmark',21)+'</button></div>'+
  '<div><h3>'+title+'</h3>'+meta(i)+'</div><div class="row foot"><b>'+escapeText(v.bolsa||'Bolsa a consultar')+'</b><button class="link" data-ac="job" data-n="'+i+'" aria-label="Ver detalhes de '+title+'">Ver detalhes</button></div></article>'
 }).join('')||'<div class="empty"><p>'+(onlySaved&&!saved.size?'Use o marcador em uma vaga para salvá-la neste navegador.':'Nenhuma vaga com esses filtros.')+'</p><button class="link" data-ac="reset">Mostrar todas</button></div>'
 $('#count').textContent=match.length?ids.length+' de '+match.length+(match.length===1?' vaga':' vagas'):'Nenhuma vaga'
 $('#more').hidden=match.length<=3
 $('#more').textContent=expanded?'Mostrar menos':'Ver todas as vagas'
 $('[data-ac="saved"]').setAttribute('aria-pressed',String(onlySaved))
 $('#slabel').textContent=onlySaved?'Voltar ao mural':'Vagas salvas ('+saved.size+')'
 if(focus!=null)$('#cards [data-ac="save"][data-n="'+focus+'"]')?.focus({preventScroll:true})
}
function reset(){for(const s of ['#search','#mode','#area'])$(s).value=''
 onlySaved=false;expanded=true;showJobs()}
function job(i){
 const v=vagas[i]
 const button=v.link?'<a target="_blank" rel="noopener noreferrer" class="btn dark" href="'+escapeText(v.link)+'">Candidatar-se</a>':'<button class="btn dark" id="applyMail">Ver e-mail para candidatura</button>'
 popup('Engenharia Física',escapeText(v.titulo),'<p>'+escapeText(v.empresa)+' · '+escapeText(v.modalidade)+'</p>'+meta(i)+'<h3>Atividades e condições</h3><p>'+escapeText(v.atividades)+'</p><p>'+escapeText(v.bolsa||'Bolsa a consultar')+'</p><div class="actions" data-application>'+button+'</div>')
 if(!v.link)$('#applyMail').onclick=()=>{
  $('#applyMail').parentNode.innerHTML='<div id="challenge"></div>'
  verify('','',{candidatura:true,contato:v.contato})
 }
}
function chart(){
 const y=$('#year').value,counts={},totals=periods.map(p=>Object.values(historico[p]).reduce((a,b)=>a+b,0))
 for(const p of periods)if(!y||p===y)for(const [name,n] of Object.entries(historico[p]))counts[name]=(counts[name]||0)+n
 const sum=Object.values(counts).reduce((a,b)=>a+b,0)
 $('#bars').innerHTML=periods.map((p,i)=>'<button class="series" data-ac="series" data-n="'+i+'" aria-pressed="'+(p===y)+'"><span>'+p+'<b>'+totals[i]+'</b></span><span class="track"><b style="width:'+100*totals[i]/Math.max(...totals)+'%"></b></span></button>').join('')
 $('#paths').innerHTML=Object.entries(counts).sort((a,b)=>b[1]-a[1]||locais[a[0]][0].localeCompare(locais[b[0]][0],'pt-BR')).map(([key,n])=>'<tr><td>'+escapeText(locais[key][0])+'</td><td>'+n+'</td></tr>').join('')
 $('#summary').textContent=sum+' registros'+(y?' em '+y+'. Selecione o período novamente para ver todos.':'. Selecione um período para filtrar a tabela.')
}
// Identificador temporário, válido apenas enquanto a página está aberta.
function sessaoEF(){
 if(!sessaoEF.id)sessaoEF.id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
 return sessaoEF.id
}
async function proteger(box,alvo,mostrar,proposta=null,editar=null,aviso=''){
 const envio=!!proposta
 const falhar=(texto,tentar=true)=>{
  if(!box.isConnected)return
  const p=document.createElement('p')
  p.setAttribute('role','alert')
  p.textContent=texto
  box.replaceChildren(p)
  if(tentar){
   const retry=document.createElement('button')
   retry.className='link'
   retry.textContent='Tentar novamente'
   retry.onclick=()=>proteger(box,alvo,mostrar,proposta,editar)
   box.append(retry)
  }
 }
 const erroLimite='Muitas consultas em pouco tempo. Aguarde alguns minutos e tente novamente.'
 box.innerHTML='<p role="status">Preparando a verificação…</p>'
 let q,sessao
 try{sessao=sessaoEF();q=await servico('desafio',null,{alvo,sessao})}
 catch{return falhar('Não foi possível carregar a verificação. Confira sua conexão.')}
 if(!box.isConnected)return
 if(q.erro==='limite')return falhar(erroLimite)
 if(q.erro==='contato')return falhar('Este contato não está disponível. Confira a página oficial ou atualize o mural.',false)
 if(!q.id||!q.pergunta)return falhar('Verificação indisponível. Tente novamente em instantes.')
 box.innerHTML='<p class="error" role="alert"></p><form class="verif"><label>Digite os quatro algarismos na ordem indicada<strong></strong><input type="text" inputmode="numeric" required pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="0000"></label><input name="website" hidden tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn dark"></button></form>'
 const form=box.querySelector('form'),input=form.querySelector('label input'),btn=form.querySelector('button')
 box.querySelector('.error').textContent=aviso
 form.querySelector('strong').textContent=q.pergunta
 btn.textContent=envio?'Enviar para análise':'Verificar'
 if(modal.open)input.focus()
 form.onsubmit=async ev=>{
  ev.preventDefault()
  if(btn.disabled)return
  btn.disabled=true
  if(editar)editar.disabled=true
  btn.textContent=envio?'Enviando…':'Verificando…'
  let r
  try{
   r=await servico(envio?'proposta':'contato',{...proposta,alvo,sessao,token:q.id,resposta:input.value.trim(),website:form.elements.website.value})
  }catch{
   return envio?falhar('Não foi possível confirmar o recebimento. Consulte a coordenação antes de reenviar.',false):falhar('Não foi possível consultar o contato.')
  }
  if(!box.isConnected)return
  if(editar)editar.disabled=false
  if(r.erro==='verificacao')return proteger(box,alvo,mostrar,proposta,editar,'O código expirou ou está incorreto. Use os novos algarismos.')
  if(r.erro==='limite')return falhar(erroLimite)
  if(envio){
   if(r.ok===true)return mostrar()
   return falhar(r.erro==='dados'?'Revise os dados. Informe o e-mail apenas no campo de candidatura.':'Não foi possível encaminhar a vaga. Tente mais tarde.',false)
  }
  if(typeof r.email==='string'&&/^[^\s@?&#]+@[^\s@?&#]+$/.test(r.email))return mostrar(r.email)
  return falhar('Contato indisponível. Confira a página oficial ou atualize o mural.',false)
 }
}
function verify(subject='',body='',unit=null){
 const post=!!body
 const business=unit?.city
 if(business){
  const help=unit.careers?'Consulte as oportunidades em Trabalhe conosco. Use o e-mail abaixo para perguntar sobre o processo seletivo.':unit.jobs?'A empresa divulga este endereço para contato com RH ou envio de currículos.':unit.unit==='GO Drives'?'Para enviar currículo, use o formulário Trabalhe Conosco. O e-mail abaixo é comercial.':'Use este e-mail para perguntar quem cuida do recrutamento. Aguarde a indicação antes de enviar seu currículo.'
  const carreira=unit.careers?'<a href="'+unit.careers+'" target="_blank" rel="noopener noreferrer">Trabalhe conosco</a>':''
  popup(unit.city,unit.unit,'<p>'+help+'</p><div id="challenge"></div><div class="below"><a href="'+unit.source+'" target="_blank" rel="noopener noreferrer">'+(unit.unit==='GO Drives'?'Trabalhe Conosco':'Página da empresa')+'</a>'+carreira+'</div>')
 }else if(!post&&!unit?.candidatura){
  const profile={CRTI:'https://if.ufg.br/p/39217-professores-efetivos',LabMic:'https://if.ufg.br/p/39328-tecnico-administrativos'}
  const ref=unit?.source||urls.coord
  const extra=unit?.channel?'<a href="'+unit.channel+'" target="_blank" rel="noopener noreferrer">Contato institucional</a>':profile[unit?.unit]?'<a target="_blank" rel="noopener noreferrer" href="'+profile[unit.unit]+'">Perfil no IF</a>':''
  const canal=unit?.channel?'<p>Este é o e-mail institucional da equipe. Consulte a disponibilidade de estágio e de supervisão.</p>':''
  popup(unit?.unit||'Coordenação de estágio',unit?.name||'Prof. Victor Barbosa Martins','<p>'+(unit?.role||'Engenharia Física · IF/UFG')+'</p>'+canal+'<div id="challenge"></div><div class="below"><a href="'+ref+'" rel="noopener noreferrer" target="_blank">Página oficial</a>'+extra+'</div>')
 }
 const container=$('#challenge')
 proteger(container,unit?unit.contato:'coord',mail=>{
  const a=document.createElement('a')
  a.className=post?'btn dark':'linkmail'
  a.href='mailto:'+mail+(post?'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body):'')
  a.textContent=post?'Abrir aplicativo de e-mail':mail
  container.replaceChildren(a)
  if(unit&&!unit.candidatura){
   const draft=document.createElement('a')
   draft.className='btn dark'
   draft.textContent=business&&!unit.jobs?'Consultar canal de recrutamento':'Perguntar sobre estágio'
   if(business){
    const question=unit.jobs?'Gostaria de saber se há oportunidades de estágio em '+unit.topic.toLowerCase()+' e como posso me candidatar. A empresa utiliza convênio direto com a UFG ou um agente de integração? Se houver um agente, poderiam informar o nome e o CNPJ?':'Poderiam me indicar o canal responsável por estágios na empresa? Gostaria de confirmar também se as vagas são intermediadas por algum agente de integração.'
    draft.href='mailto:'+mail+'?subject='+encodeURIComponent('Estágios em Engenharia Física · UFG')+'&body='+encodeURIComponent('Olá! Sou estudante de Engenharia Física da UFG. '+question+'\n\nAgradeço pela atenção.')
   }else draft.href='mailto:'+mail+'?subject='+encodeURIComponent('Consulta sobre estágio em Engenharia Física · '+unit.unit)+'&body='+encodeURIComponent('Olá, '+(unit.channel?'equipe do '+unit.unit:unit.name.split(' ')[0])+'!\n\nSou estudante de Engenharia Física da UFG e gostaria de saber se há previsão de vagas de estágio na unidade '+unit.unit+' e como posso me candidatar.\n\nAgradeço pela atenção.')
   const help=document.createElement('p')
   help.className='hint'
   help.textContent='Abre um rascunho no seu aplicativo de e-mail. Personalize antes de enviar.'
   container.append(draft,help)
  }
  if(post){
   const text=document.createElement('p')
   text.textContent='Se o aplicativo não abrir, copie o resumo acima e envie para '+mail+'.'
   text.className='hint'
   container.append(text)
  }
  a.focus()
 })
}
function future(){
 popup('Para empresas','Posso oferecer vagas no futuro',
 '<p>Deixe um contato para a coordenação de Engenharia Física. Não é preciso ter uma vaga aberta.</p>'+
 '<form id="future"><label class="full">Empresa<input name="org" autocomplete="organization" required maxlength="100"></label>'+
 '<label class="full">E-mail de contato<input name="reply" type="email" autocomplete="email" required maxlength="150"></label>'+
 '<label class="full">Área de interesse (opcional)<input name="field" maxlength="100" placeholder="Ex. automação industrial"></label>'+
 '<label class="full agree"><input type="checkbox" required>Autorizo a coordenação a entrar em contato sobre estágios futuros.</label>'+
 '<button class="btn dark">Preparar e-mail</button></form><div id="review" hidden></div>'+
 '<p class="hint">O cadastro depende do envio pelo seu aplicativo de e-mail. Os dados não aparecem no site.</p>')
 const form=$('#future'),review=$('#review')
 form.oninput=e=>e.target.setCustomValidity('')
 form.onsubmit=e=>{
  e.preventDefault()
  const org=form.elements.org.value.trim(),reply=form.elements.reply.value.trim(),field=form.elements.field.value.trim()
  if(!org){form.elements.org.setCustomValidity('Informe o nome da empresa.');form.elements.org.reportValidity();return}
  const body=['Olá! Temos interesse em oferecer estágios a estudantes de Engenharia Física da UFG no futuro.','Empresa: '+org,'Contato: '+reply,field?'Área: '+field:'','Autorizo a coordenação a entrar em contato pelo e-mail indicado.'].filter(Boolean).join('\n')
  form.hidden=true
  review.hidden=false
  review.innerHTML='<p class="note"></p><button class="link">Alterar dados</button><div id="challenge"></div>'
  review.querySelector('p').textContent=body
  review.querySelector('button').onclick=()=>{review.hidden=true;review.replaceChildren();form.hidden=false;form.elements.org.focus()}
  verify('Interesse em estágios futuros | '+org,body)
 }
}

function post(){
 popup('Para empresas','Oferecer uma vaga','<p>A coordenação de Engenharia Física revisa cada proposta. A vaga só aparece no mural após aprovação.</p><form id="vacancy">'+
 '<label>Empresa<input name="company" required maxlength="75" autocomplete="organization" placeholder="Nome da organização"></label><label>Título da vaga<input name="title" required maxlength="90" placeholder="Ex. Estágio em óptica"></label>'+
 '<label>Modalidade<select name="mode" required><option value="">Selecione</option><option>Presencial</option><option>Híbrido</option><option>Remoto</option></select></label><label>Cidade e estado<input name="city" required maxlength="65" placeholder="Ex. Goiânia, GO"></label>'+
 '<label>Área de atuação<input name="area" required maxlength="70" placeholder="Ex. Instrumentação"></label><label>Horas por semana<input name="hours" type="number" min="1" max="30" required></label>'+
 '<label class="full">Bolsa e benefícios<input name="pay" maxlength="55" placeholder="A consultar"></label>'+
 '<label class="full">Atividades e condições<textarea name="description" rows="3" required maxlength="550" placeholder="Descreva as atividades e o prazo de inscrição"></textarea></label>'+
 '<label class="full">Link ou e-mail para candidatura<input name="apply" required maxlength="250" placeholder="https://… ou e-mail de recrutamento"></label>'+
 '<button class="btn dark full">Revisar vaga</button></form>')
 const form=$('#vacancy'),mode=form.elements.mode,city=form.elements.city
 mode.onchange=()=>{city.disabled=mode.value==='Remoto';city.required=!city.disabled;if(city.disabled)city.setCustomValidity('')}
 form.oninput=e=>e.target.setCustomValidity('')
 form.onsubmit=e=>{
  e.preventDefault()
  for(const field of form.querySelectorAll('input:enabled,textarea')){
   if(field.required&&!field.value.trim()){field.setCustomValidity('Preencha este campo.');field.reportValidity();return}
  }
  const d=Object.fromEntries(new FormData(form))
  if((/^https:/i.test(d.apply.trim())&&/@|%40/i.test(d.apply))||!/^(https:\/\/[^\s/]+\.[^\s]+|[^\s@]+@[^\s@]+\.[^\s@]+)$/i.test(d.apply.trim())){form.elements.apply.setCustomValidity('Use um e-mail ou um endereço iniciado por https://.');form.elements.apply.reportValidity();return}
  const text=['Empresa: '+d.company,'Vaga: '+d.title,'Área: '+d.area,'Jornada: '+d.hours+' h/semana','Bolsa e benefícios: '+(d.pay||'A consultar'),'Modalidade: '+d.mode+(d.city?' · '+d.city:''),'Atividades e condições: '+d.description,'Candidatura: '+d.apply].join('\n')
  const review=document.createElement('div')
  review.innerHTML='<h3>Resumo da vaga</h3><p style="white-space:pre-line;overflow-wrap:anywhere"></p><button class="link">Editar dados</button><p class="note">Abra seu aplicativo de e-mail e envie a proposta para análise. A coordenação só a publicará após aprovação.</p><div id="challenge"></div>'
  review.querySelector('p').textContent=text
  form.hidden=true;form.after(review)
  review.querySelector('button').onclick=()=>{review.remove();form.hidden=false;form.elements.company.focus()}
  if(online){
   review.querySelector('.note').textContent='Ao enviar, a coordenação receberá um aviso por e-mail. Sua proposta ficará pendente até a aprovação.'
   revisarOnline(d,review)
  }else verify('[Estágios EF] Revisar vaga · '+d.company+' · '+d.title,text)
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-ac]'),ac=el?.dataset.ac,n=Number(el?.dataset.n)

 switch(ac){
 case 'unit':verify('','',unidades[n]);break
 case 'close':modal.close();break
 case 'contact':verify();break
 case 'future':future();break
 case 'company':verify('','',contatosExternos[n]);break
 case 'post':post();break
 case 'save':saved.has(vagas[n].id)?saved.delete(vagas[n].id):saved.add(vagas[n].id);try{localStorage.setItem('ef.vagas.v4',JSON.stringify([...saved]))}catch{}showJobs();break
 case 'more':expanded=!expanded;showJobs();break
 case 'saved':onlySaved=!onlySaved;expanded=true;showJobs();break
 case 'job':job(n);break
 case 'reset':reset();break
 case 'series':$('#year').value=$('#year').value===periods[n]?'':periods[n];chart();$('#bars [data-n="'+n+'"]').focus({preventScroll:true});break
 }
})
for(const k of ['#area','#mode','#search'])$(k).addEventListener('input',()=>{expanded=true;showJobs()})
$('#year').addEventListener('change',chart)
chart();showJobs()
route()

async function servico(acao,dados,params={}){
 const url=new URL(SERVICO_VAGAS)
 url.searchParams.set('acao',acao)
 for(const [k,v] of Object.entries(params))url.searchParams.set(k,v)
 url.searchParams.set('t',String(Date.now()))
 const opts={credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000)}
 if(dados){opts.method='POST';opts.body=new URLSearchParams({...dados,acao})}
 const r=await fetch(url,opts)
 if(!r.ok)throw Error('Serviço indisponível')
 return r.json()
}
function revisarOnline(d,review){
 const box=review.querySelector('#challenge'),editar=review.querySelector('button')
 proteger(box,'proposta',()=>{
  review.innerHTML='<h3>Proposta recebida</h3><p>A coordenação recebeu o aviso para revisar sua vaga. Ela só aparecerá no mural após aprovação.</p><button class="btn dark" data-ac="close">Fechar</button>'
 },d,editar)
}
let atualizando=false,versao=''
async function carregarVagas(){
 if(document.hidden||atualizando||!online)return
 atualizando=true
 try{
  const data=await servico('mural')
  if(!Array.isArray(data.vagas))throw Error('Resposta inválida')
  const nova=JSON.stringify(data.vagas)
  if(nova===versao)return
  const area=$('#area').value
  const validas=data.vagas.filter(v=>typeof v.id==='string'&&(/^(https:\/\/)/i.test(v.link)||v.contato==='vaga-'+v.id))
  vagas.splice(0,vagas.length,...validas)
  if($('#inside [data-application]'))modal.close()
  areas.splice(0,areas.length,...new Set(vagas.map(v=>v.area)))
  $('#area').length=1
  areas.forEach(a=>$('#area').add(new Option(a,a)))
  if(areas.includes(area))$('#area').value=area
  for(const id of saved)if(!vagas.some(v=>v.id===id))saved.delete(id)
  try{JSON.parse(localStorage.getItem('ef.vagas.v4')||'[]').forEach(id=>{if(vagas.some(v=>v.id===id))saved.add(id)})}catch{}
  $('#jobStatus').hidden=true
  showJobs()
  versao=nova
 }catch{
  versao=''
  $('#jobPanel').hidden=true
  $('#noJobs').hidden=true
  $('#jobStatus').hidden=false
  $('#jobStatus').textContent='Não foi possível consultar as vagas agora. Tente novamente em instantes.'
  vagas.length=0
  $('#cards').replaceChildren()
  if($('#inside [data-application]'))modal.close()
 }finally{atualizando=false}
}
if(online){
 $('#noJobs').hidden=true;$('#jobPanel').hidden=true;$('#jobStatus').hidden=false
 carregarVagas()
 setInterval(carregarVagas,90000)
 document.addEventListener('visibilitychange',carregarVagas)
}
