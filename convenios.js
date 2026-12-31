// A mesma consulta pública usada pela tabela da PROGRAD. A busca do visitante fica no navegador.
const conveniosEF=(()=>{
 const feed='https://script.google.com/macros/s/AKfycbydz-6t_rwTOhYoa46FPjD7_kdEcjBiesZ1RinGpkkVFM6gf5V_StaqXNoHINtN_5Rp/exec'
 const dig=s=>String(s||'').replace(/\D/g,'')
 const chave=s=>plain(String(s||'')).replace(/[^a-z0-9]/g,'')
 const hoje=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date())
 const br=s=>s?s.split('-').reverse().join('/'):''
 const perfis={
  "Alfig":["40436681000150", "ALFIG SOLUCOES TECNOLOGICAS PARA AGROINDUSTRIA LTDA"],
  "Axios Brasil":["40860034000170", "AXIOS BRASIL PRODUTOS CIENTIFICOS LTDA"],
  "Confiar Radioterapia":["26044170000161", "CONFIAR - CENTRO DE ONCOLOGIA E FISICA APLICADA A RADIOTERAPIA LTDA"],
  "Connect Sistemas de Energia":["23528372000190", "CONNECT SISTEMAS DE ENERGIA LTDA"],
  "Ecoset":["28822125000116", "ECOSET ENERGIA E AUTOMACAO LTDA"],
  "Enerwatt Engenharia":["07791042000109", "Enerwatt Engenharia, Indústria e Comércio Ltda."],
  "GeoBrasil Controle Tecnológico":["44694380000187", "GEOBRASIL CONTROLE TECNOLOGICO LTDA"],
  "MapaBase":["30621401000120", "MAPABASE GEOTECNOLOGIAS E PROJETOS LTDA"],
  "MR Motores Aeronáuticos":["55162118000108", "MR MOTORES AERONAUTICOS LTDA"],
  "Photonex Solar Solutions":["30805662000108", "PMT - PHOTONEX COMERCIO DE MATERIAL ELETRICO LTDA"],
  "Vedare Acústica":["28295757000179", "VEDARE ACUSTICA INDUSTRIA COMERCIO LTDA"],
  "Volga":["03347463000112", "VOLGA ENGENHARIA INDUSTRIA E COMERCIO LTDA"],

  'E.Quality':['59161519000102','E.Quality Soluções'],
  'Modal Gestora de Ativos em Geração Distribuída':['62228758000139','Modal GD'],
  'RTEP':['37645074000195','RTEP Acionamentos'],
  'S2I Distribuição Industrial':['58450287000131'],
  'Orbis Engenharia Clínica e Hospitalar':['','Orbis'],
  'Dantech Engenharia':['21793093000129'],
  'Neron Engenharia':['46344447000189'],
  'GO Drives':['52348277000103'],
  'Alexmar':['05384519000134'],
  'Potência Padrões':['','Elian Eletric'],
  'Suporty':['','Gramme Metrologia'],
  'Grupo Equatorial':['','Equatorial Goiás','CELG Distribuição'],
  'Embrapa':['','Empresa Brasileira de Pesquisa Agropecuária'],
  'Opto S&D / Akaer':['','Akaer','Opto S&D','Opto Tecnologia Optrônica'],
  'Instituto Eldorado':['','Instituto de Pesquisas Eldorado'],
  'Bosch':['','Robert Bosch'],
  'WEG':['','WEG Equipamentos Elétricos'],
  'CNPEM':['','Centro Nacional de Pesquisa em Energia e Materiais'],
  'Central Sicredi Brasil Central':['','Sicredi Brasil Central'],
  'Synkar Tecnologia em Automação':['','Synkar']
 }
 function dataIso(d,m,a){
  const iso=[a,m.padStart(2,'0'),d.padStart(2,'0')].join('-')
  const date=new Date(iso+'T12:00:00Z')
  return Number.isFinite(+date)&&date.toISOString().slice(0,10)===iso?iso:''
 }
 function ler(row){
  const validade=String(row['Vigência']||'').trim()
  const m=validade.match(/^(\d{1,2})\/(\d{1,2})\/(20\d{2})\s*(?:a|até|[-–])\s*(\d{1,2})\/(\d{1,2})\/(20\d{2})\.?$/i)
  const inicio=m?dataIso(...m.slice(1,4)):'',fim=m?dataIso(...m.slice(4)):''
  const empresa=String(row.Conveniado||'').trim(),apelido=String(row['Sigla/Nome de fantasia']||'').trim()
  const cursos=String(row['Cursos de Interesse']||'').trim(),objeto=String(row.Objeto||'').trim()
  const numero=String(row['Número do Convênio']||'').trim(),cnpj=String(row.CNPJ||'').trim(),cidade=String(row['Cidade/UF']||'').trim()
  const agente=/intermedia|agente de integra/.test(plain(objeto))
  const regular=plain(row['Finalidade do Instrumento']||'')==='estagio'&&/estagio/.test(plain(objeto))&&!!inicio&&!!fim&&inicio<=fim
  return {empresa,apelido,cursos,objeto,numero,cnpj,cidade,validade,inicio,fim,agente,regular,
   nomes:[empresa,apelido].map(chave),busca:[empresa,apelido,cnpj,numero,cidade].map(chave)}
 }
 const vigente=(r,d)=>r.regular&&r.inicio<=d&&d<=r.fim
 function avaliar(nome,base,d){
  const [id,...aliases]=perfis[nome]||['']
  const nomes=[nome,...aliases].map(chave)
  const candidatos=base.filter(r=>!r.agente&&((id&&dig(r.cnpj)===id)||r.nomes.some(n=>nomes.some(v=>n===v||(v.length>=4&&n.startsWith(v))))))
  const exatos=candidatos.filter(r=>id&&dig(r.cnpj)===id&&r.nomes.some(n=>nomes.some(v=>n===v||n.startsWith(v))))
  const atual=exatos.filter(r=>vigente(r,d)).sort((a,b)=>b.fim.localeCompare(a.fim))[0]
  if(atual)return {tipo:'direto',texto:'Convênio direto até '+br(atual.fim),itens:[atual,...candidatos.filter(r=>r!==atual)]}
  if(exatos.length&&exatos.length===candidatos.length&&exatos.every(r=>r.regular))return {tipo:'rever',texto:'Fora da vigência na data',itens:candidatos}
  if(candidatos.length)return {tipo:'rever',texto:exatos.length?'Verificar vigência':'Confirmar CNPJ',itens:candidatos}
  return {tipo:'incerto',texto:'Convênio direto não localizado',itens:[]}
 }
 let base=recorteUFG.registros.map(ler),ref=recorteUFG.data,modo='recorte',ultima=0,carregando=false
 let data=hoje(),selecionada=false,repintar=null
 const botoes=new Map()
 function anexar(destino,nome){
  const b=document.createElement('button')
  b.type='button';b.className='acordo';b.setAttribute('aria-haspopup','dialog')
  b.onclick=()=>abrir(nome)
  destino.append(b);botoes.set(nome,b)
 }
 function atualizarTela(){
  for(const [nome,b] of botoes){
   const r=avaliar(nome,base,data)
   b.dataset.tipo=r.tipo
   b.textContent=r.texto
   b.setAttribute('aria-label',nome+' · '+r.texto+' · Ver detalhes do convênio')
   b.closest('[data-firma]').dataset.direto=String(r.tipo==='direto')
  }
  // Priorize os convênios vigentes conforme a data escolhida, sem gravar o status na empresa.
  const regional=$('#regional')
  const ordem=[...regional.children].sort((a,b)=>
    Number(b.dataset.direto==='true')-Number(a.dataset.direto==='true')||
    a.dataset.firma.localeCompare(b.dataset.firma,'pt-BR'))
  if(ordem.some((row,i)=>row!==regional.children[i]))regional.append(...ordem)
  const status=carregando?'Consultando a UFG…':modo==='online'?'Consulta à UFG em '+br(ref):'Consulta ao vivo indisponível. '+(modo==='anterior'?'Última consulta em ':'Recorte da UFG de ')+br(ref)+'.'
  $('#fonteAcordos').textContent=status
  if($('#consultaAgente'))repintar?.()
  if($('#soVigentes').checked||$('#firmFilter').value)$('#firmFilter').dispatchEvent(new Event('input'))
 }
 async function atualizar(forcar=false){
  if(!selecionada&&data!==hoje()){data=hoje();atualizarTela()}
  if(carregando||(!forcar&&Date.now()-ultima<(modo==='online'?900000:60000)))return
  carregando=true;atualizarTela()
  try{
   const res=await fetch(feed,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(30000)})
   if(!res.ok)throw Error()
   const raw=await res.json()
   if(!Array.isArray(raw)||raw.length<100)throw Error()
   const novos=raw.map(ler)
   if(novos.filter(r=>r.empresa&&r.numero&&r.regular).length<raw.length*0.65||!novos.some(r=>r.agente))throw Error()
   base=novos;ref=hoje();modo='online'
  }catch{modo=modo==='recorte'?'recorte':'anterior'}
  finally{ultima=Date.now();carregando=false;atualizarTela()}
 }
 function item(r,confere){
  const artigo=document.createElement('article')
  const cab=document.createElement('strong')
  cab.textContent=r.empresa+(r.apelido&&r.apelido!=='-'&&chave(r.empresa)!==chave(r.apelido)?' · '+r.apelido:'')
  artigo.append(cab)
  const p=(texto,classe='')=>{const el=document.createElement('p');el.className=classe;el.textContent=texto;artigo.append(el)}
  const estado=!r.regular?'Verifique as datas na UFG':vigente(r,data)?'Vigente na data escolhida':data<r.inicio?'Ainda não iniciado na data escolhida':'Encerrado na data escolhida'
  p((r.agente?'Intermediação':'Convênio direto')+' · '+r.numero+' · '+estado,'estado')
  p([r.validade,r.cidade,dig(r.cnpj).length===14?'CNPJ '+r.cnpj:'CNPJ a confirmar'].filter(Boolean).join(' · '))
  if(!r.agente){
   p(r.objeto)
   if(/engenharia\s+fisica/.test(plain(r.cursos)))p('Engenharia Física consta entre os cursos de interesse.','destaque')
   else p('Confirme se o convênio atende ao curso.'+(r.cursos&&!/^(-|não informado)$/i.test(r.cursos)?' Cursos de interesse — '+r.cursos:''))
   if(confere)p('Compare o CNPJ com o informado pela empresa antes de usar este registro.')
  }else p('Confirme com a empresa se este agente intermedeia a sua vaga.')
  return artigo
 }
 function abrir(nome=''){
  const historico=nome==='Central Sicredi Brasil Central'
  popup('Convênios de estágio',escapeText(nome||'Consultar empresa ou agente'),
   '<div class="verConvenio"><label>Início previsto do estágio<input type="date" id="dataConsulta" required></label><div id="empresaConsulta"></div>'+
   (historico?'<p class="referencia">O curso tem um registro anterior via IEL-GO (406/2024). Confirme o agente da vaga atual.</p>':'')+
   '<label for="consultaAgente">Buscar empresa ou agente de integração</label><input type="search" id="consultaAgente" placeholder="Nome, CNPJ ou número do convênio" autocomplete="off">'+
   '<p class="hint">Se a empresa usar um agente, peça o nome e o CNPJ dele. O convênio do agente só se aplica às vagas que ele intermedeia.</p>'+
   '<div id="achados" aria-live="polite"></div><p class="hint" id="statusConsulta"></p><div class="below">'+link('vigentes','Tabela da UFG')+link('agentes','Agentes de integração')+'</div></div>')
  const dt=$('#dataConsulta'),query=$('#consultaAgente'),grupo=$('#empresaConsulta'),lista=$('#achados')
  dt.value=data
  if(historico)query.value='406/2024'
  function busca(){
   lista.replaceChildren()
   const v=chave(query.value)
   if(!v)return
   if(v.length<3){lista.textContent='Digite pelo menos três caracteres.';return}
   const itens=base.filter(r=>r.busca.some(t=>t.includes(v))).sort((a,b)=>Number(b.busca.includes(v))-Number(a.busca.includes(v)))
   if(!itens.length){lista.textContent='Nenhum registro localizado nesta consulta. Confira o CNPJ e a tabela da UFG.';return}
   const max=8
   for(const r of itens.slice(0,max))lista.append(item(r,false))
   if(itens.length>max)lista.append('Exibindo 8 de '+itens.length+' resultados. Refine a busca com o CNPJ.')
  }
  repintar=()=>{
   grupo.replaceChildren()
   if(nome){
    const r=avaliar(nome,base,data)
    if(!r.itens.length)grupo.textContent='Não localizamos um convênio direto para este nome. A empresa pode usar outra razão social ou um agente de integração.'
    for(const x of r.itens.slice(0,5))grupo.append(item(x,r.tipo!=='direto'||dig(x.cnpj)!==perfis[nome]?.[0]))
   }
   $('#statusConsulta').textContent=$('#fonteAcordos').textContent+(modo==='recorte'?' A busca local cobre apenas os convênios selecionados e os agentes.':'')
   busca()
  }
  dt.onchange=()=>{
   if(!/^20\d\d-\d\d-\d\d$/.test(dt.value)){dt.value=data;return}
   data=dt.value;selecionada=true;$('#inicioConvenio').value=data;atualizarTela()
  }
  query.oninput=busca
  repintar();atualizar()
  if(!nome)query.focus()
 }
 function iniciar(){
  $('#inicioConvenio').value=data
  $('#inicioConvenio').onchange=e=>{
   const value=e.target.value
   selecionada=/^20\d\d-\d\d-\d\d$/.test(value);data=selecionada?value:hoje()
   $('#inicioConvenio').value=data;atualizarTela()
  }
  $('#soVigentes').onchange=()=>$('#firmFilter').dispatchEvent(new Event('input'))
  $('#verAgente').onclick=()=>abrir()
  $('#recarregarConvenios').onclick=()=>atualizar(true)
  atualizarTela()
  window.addEventListener('hashchange',()=>{if(location.hash==='#empresas')atualizar()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&location.hash==='#empresas')atualizar()})
  if(location.hash==='#empresas')atualizar()
 }
 return {iniciar,anexar}
})()
for(const row of document.querySelectorAll('[data-firma]')){
 conveniosEF.anexar(row.classList.contains('business')?row.firstElementChild:row,row.dataset.firma)
}
conveniosEF.iniciar()
