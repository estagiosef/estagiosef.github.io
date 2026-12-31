// Endereço público da implantação do mural. Nunca inclua credenciais aqui.
const SERVICO_VAGAS='https://script.google.com/macros/s/AKfycbyWqsdAsD9v4msK5h2Fk5hlmhvc2tiOaK0RXFf6it2dgLDZsFWagizkd-U-ZjLRywfNjw/exec'
// Somente anúncios aprovados pela coordenação. Ver formato em LEIA-ME.md.
const anuncios=[]
const vagas=anuncios.filter(a=>a.ativo===true && /^https:\/\//.test(a.link))
const areas=[...new Set(vagas.map(a=>a.area))]
// Período conforme a coordenação, totais por local. Nenhum registro individual.
const locais={
 eq:['E.Quality','Engenharia clínica','https://equalityengenharia.com/'],
 embrapa:['Embrapa','Pesquisa agropecuária · Inclui a unidade Arroz e Feijão','https://www.embrapa.br/web/arroz-e-feijao/estagios-e-bolsas'],
 modal:['Modal Gestora de Ativos em Geração Distribuída','Geração distribuída',''],
 orbis:['Orbis Engenharia Clínica e Hospitalar','Tecnologia hospitalar','https://orbisengenhariaclinica.com.br/trabalhe-conosco/'],
 rapido:['Rápido Araguaia','Transporte coletivo','https://www.rapidoaraguaia.com.br/'],
 rtep:['RTEP','Automação industrial','https://rtep.com.br/contato/'],
 sicredi:['Central Sicredi Brasil Central','Consultoria financeira','https://sicredi.gupy.io/'],
 synkar:['Synkar Tecnologia em Automação','Robótica e automação','https://synkar.com/contato/'],
 ipe:['IPElab','#ufg'],
 lab:['LABMEC (EMC)','#ufg']
}
const historico={
 '2025-2':{eq:3,orbis:1,embrapa:3,synkar:1},
 '2026-1':{eq:2,modal:2,sicredi:1,rapido:1},
 '2026-2':{embrapa:3,ipe:1,rtep:1},
 '2026-4':{lab:2}
}
const pro='https://prograd.ufg.br/p/'
const urls={
 ufg:'https://ufg.br/',if:'https://if.ufg.br/',curso:'https://if.ufg.br/p/4857-engenharia-fisica',coord:'https://if.ufg.br/p/40574-coordenacoes-de-estagio',
 reg:'https://files.cercomp.ufg.br/weby/up/3/o/Regulamento_de_Est%C3%A1gio_de_Engenharia_F%C3%ADsica.pdf',
 ppc:'https://files.cercomp.ufg.br/weby/up/3/o/Resolucao_CEPEC_2015_1379_Engenharia_Fisica.pdf#page=16',
 lei:'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11788.htm#art10',
 ecno:pro+'estagio-nao-obrigatorio',estagios:pro+'estagios',obrig:pro+'36725-estagio-obrigatorio',formularios:pro+'estagio-nao-obrigatorio#formularios',novo:pro+'39593-tutoriais-estagio-nao-obrigatorio-primeiros-passos',
 mural:pro+'mural-de-vagas',agentes:pro+'42823-esta-a-procura-de-um-estagio',empresas:pro+'44954-convenios-para-empresas-instituicoes-ou-orgaos-publicos',vigentes:pro+'42887-convenios-instrumentos-celebrados-pela-ufg'
}
const unidades=[
  {
    "unit": "IPElab",
    "topic": "Prototipagem e fabricação digital",
    "name": "Marcus Carrião dos Santos",
    "role": "Coordenador geral",
    "source": "https://ipelab.ufg.br/p/62404-equipe-fisica",
    "past": true,
    "contato": "ipelab"
  },
  {
    "unit": "LABMEC (EMC)",
    "topic": "Mecânica Aplicada, instrumentação e robótica",
    "name": "Gino Bertolucci Colherinhas",
    "role": "Integrante da equipe de Mecânica Aplicada",
    "source": "https://emc.ufg.br/p/46777-laboratorio-de-mecanica-aplicada-labmec",
    "past": true,
    "contato": "labmec-emc"
  },
  {
    "unit": "CEIA",
    "name": "Telma Woerle de Lima Soares",
    "role": "Diretora executiva",
    "topic": "Centro de Excelência em Inteligência Artificial · Ciência de dados e visão computacional",
    "source": "https://ceia.ufg.br/sobre-nos/",
    "channel": "https://ceia.ufg.br/fale-conosco/",
    "past": false,
    "contato": "ceia"
  },
  {
    "unit": "LabX",
    "name": "Lauro June Queiroz Maia",
    "role": "Coordenador",
    "topic": "Difração e espectroscopia de raios X · Caracterização de materiais",
    "source": "https://labx.if.ufg.br/p/53569-o-labx",
    "channel": "https://labx.if.ufg.br/p/59325-contato",
    "past": false,
    "contato": "labx"
  },
  {
    "unit": "CRTI",
    "topic": "Análise de materiais e caracterização instrumental",
    "name": "Jesiel Freitas Carvalho",
    "role": "Coordenador geral",
    "source": "https://crti.ufg.br/p/34680-quem-somos",
    "past": false,
    "contato": "crti"
  },
  {
    "unit": "CEMPA-Cerrado",
    "topic": "Modelagem ambiental e dados de satélite",
    "name": "Manuel Eduardo Ferreira",
    "role": "Diretor executivo",
    "source": "https://cempa.ufg.br/p/41463-equipe",
    "past": false,
    "contato": "cempa-cerrado"
  },
  {
    "unit": "LabMic",
    "topic": "Microscopia eletrônica de alta resolução",
    "name": "Tatiane Oliveira dos Santos",
    "role": "Técnica responsável",
    "source": "https://labmic.ufg.br/p/quem-somos",
    "past": false,
    "contato": "labmic"
  },
  {
    "unit": "LaMCAD",
    "topic": "Computação de alto desempenho",
    "name": "Herbert de Castro Georg",
    "role": "Coordenador geral",
    "source": "https://lamcad.ufg.br/p/32494-equipe",
    "past": false,
    "contato": "lamcad"
  },
  {
    "unit": "LABMEC (EECA)",
    "topic": "Mecânica Computacional e simulação de estruturas",
    "name": "Zenon Prado",
    "role": "Chefe do laboratório de Mecânica Computacional",
    "source": "https://labitecc.eeca.ufg.br/p/48953-laboratorio-de-mecanica-computacional-labmec",
    "past": false,
    "contato": "labmec-eeca"
  }
]
const externos=[
  [
    "Brainfarma",
    "Instrumentação e indústria farmacêutica · Anápolis, GO",
    "https://brainfarma.gupy.io/"
  ],
  [
    "Grupo Equatorial",
    "Energia elétrica e análise de dados · Goiás e outros estados",
    "https://equatorialenergia.gupy.io/"
  ]
]
const nacionais=[
  [
    "CNPEM",
    "Instrumentação científica e física de aceleradores · Campinas, SP",
    "https://pue.gupy.io/",
    "Programa Unificado de Estágios"
  ],
  [
    "Embraer",
    "Engenharia aeronáutica e tecnologia",
    "https://www.embraer.com/corporate-careers/estagio/pt/",
    "Programa de estágio"
  ],
  [
    "Bosch",
    "Sensores, instrumentação e automação industrial",
    "https://www.bosch.com.br/carreiras/estudantes-e-graduados/programa-de-estagio-1.html",
    "Programa de estágio"
  ],
  [
    "Instituto Eldorado",
    "Microeletrônica, sistemas embarcados e ensaios",
    "https://institutoeldorado.gupy.io/jobs/2920876",
    "Banco de talentos para estágio"
  ],
  [
    "Opto S&D / Akaer",
    "Óptica, câmeras para satélites e instrumentação aeroespacial",
    "https://www.akaer.com.br/trabalhe-conosco",
    "Banco de talentos da Akaer"
  ],
  [
    "Padtec",
    "Fotônica e comunicações ópticas · Campinas, SP",
    "https://padtec.gupy.io/",
    "Portal de vagas · Busque por “estágio”"
  ],
  [
    "Tractian",
    "Sensores, análise de vibrações e firmware · São Paulo, SP",
    "https://careers.tractian.com/jobs?department=Research+and+Development",
    "Vagas de P&D · Busque por “Intern”"
  ],
  [
    "WEG",
    "Máquinas elétricas, conversão de energia e automação",
    "https://wegestagio.gupy.io/",
    "Programa de estágio"
  ]
]
// Canais públicos de consulta profissional. Não indicam vagas abertas ou convênios.
const contatosExternos=[
  {
    "unit": "S2I Distribuição Industrial",
    "topic": "Automação industrial e sensores",
    "city": "Goiânia",
    "source": "https://s2i.com.br/",
    "role": "Contato geral",
    "jobs": false,
    "contato": "s2i-distribuicao-industrial"
  },
  {
    "unit": "Alfig",
    "topic": "Equipamentos para secagem e processamento de sementes",
    "city": "Goiânia",
    "role": "Contato geral",
    "source": "https://alfig.com.br/contato/",
    "jobs": false,
    "contato": "alfig"
  },
  {
    "unit": "Axios Brasil",
    "topic": "Padrões de referência para análises químicas",
    "city": "Goiânia",
    "role": "Contato geral",
    "source": "https://axiosbrasil.com.br/contato/",
    "jobs": false,
    "contato": "axios-brasil"
  },
  {
    "unit": "Confiar Radioterapia",
    "topic": "Física médica e radioterapia",
    "city": "Goiânia",
    "role": "Atendimento",
    "source": "https://grupoconfiar.com.br/",
    "jobs": false,
    "contato": "confiar-radioterapia"
  },
  {
    "unit": "Connect Sistemas de Energia",
    "topic": "Projetos de transmissão e distribuição de energia",
    "city": "Goiânia",
    "role": "Contato geral",
    "source": "https://connectenergia.com.br/",
    "jobs": false,
    "contato": "connect-sistemas-de-energia"
  },
  {
    "unit": "Ecoset",
    "topic": "Energia e automação industrial",
    "city": "Anápolis",
    "role": "Contato geral",
    "source": "https://ecoset.com.br/contato/",
    "jobs": false,
    "contato": "ecoset"
  },
  {
    "unit": "Enerwatt Engenharia",
    "topic": "Automação e sistemas elétricos",
    "city": "Goiânia",
    "role": "Atendimento",
    "source": "https://enerwatt.com.br/contact/",
    "jobs": false,
    "careers": "https://enerwatt.com.br/trabalhe-conosco/",
    "contato": "enerwatt-engenharia"
  },
  {
    "unit": "GeoBrasil Controle Tecnológico",
    "topic": "Ensaios de solos e controle de materiais",
    "city": "Goiânia",
    "role": "Atendimento técnico",
    "source": "https://www.grupogeobrasil.com.br/c%C3%B3pia-contato",
    "jobs": false,
    "contato": "geobrasil-controle-tecnologico"
  },
  {
    "unit": "MapaBase",
    "topic": "Geotecnologias, topografia e análise territorial",
    "city": "Aparecida de Goiânia",
    "role": "Comercial",
    "source": "https://reservalegal.mapabase.com.br/",
    "jobs": false,
    "contato": "mapabase"
  },
  {
    "unit": "MR Motores Aeronáuticos",
    "topic": "Manutenção e desempenho de motores a reação",
    "city": "Goiânia",
    "role": "Engenharia",
    "source": "https://mrmotoresaeronauticos.com.br/",
    "jobs": false,
    "contato": "mr-motores-aeronauticos"
  },
  {
    "unit": "Photonex Solar Solutions",
    "topic": "Energia fotovoltaica e armazenamento",
    "city": "Goiânia",
    "role": "Coordenação",
    "source": "https://photonexsolar.com.br/contato/",
    "jobs": false,
    "contato": "photonex-solar-solutions"
  },
  {
    "unit": "Vedare Acústica",
    "topic": "Isolamento acústico e controle de ruído",
    "city": "Goiânia",
    "role": "Contato geral",
    "source": "https://www.proacustica.org.br/associated/vedare-acustica/",
    "jobs": false,
    "contato": "vedare-acustica"
  },
  {
    "unit": "Volga",
    "topic": "Automação industrial e sistemas elétricos",
    "city": "Aparecida de Goiânia",
    "role": "Comercial",
    "source": "https://volga.com.br/contato/",
    "jobs": false,
    "careers": "https://volga.empregare.com/pt-br/vagas",
    "contato": "volga"
  },
  {
    "unit": "Dantech Engenharia",
    "topic": "Projetos e análises de engenharia",
    "city": "Goiânia",
    "source": "https://www.dantech.ind.br/curriculo",
    "role": "Currículos",
    "jobs": true,
    "contato": "dantech-engenharia"
  },
  {
    "unit": "Potência Padrões",
    "topic": "Infraestrutura elétrica e padrões de energia",
    "city": "Goiânia",
    "source": "https://potenciapadroes.com.br/",
    "role": "Currículos",
    "jobs": true,
    "contato": "potencia-padroes"
  },
  {
    "unit": "GO Drives",
    "topic": "Manutenção e eletrônica industrial",
    "city": "Aparecida de Goiânia",
    "source": "https://godrives.com.br/trabalheConosco",
    "role": "Comercial",
    "jobs": false,
    "contato": "go-drives"
  },
  {
    "unit": "Neron Engenharia",
    "topic": "Automação industrial e sistemas elétricos",
    "city": "Goiânia",
    "source": "https://www.neronengenharia.com.br/",
    "role": "Contato geral",
    "jobs": false,
    "contato": "neron-engenharia"
  },
  {
    "unit": "Goiás Engenharia",
    "topic": "Metrologia e manutenção industrial",
    "city": "Goiânia",
    "source": "https://www.goias.eng.br/contato/",
    "role": "Administrativo",
    "jobs": false,
    "contato": "goias-engenharia"
  },
  {
    "unit": "Suporty",
    "topic": "Calibração de instrumentos de medição",
    "city": "Goiânia",
    "source": "https://www.suporty.com.br/",
    "role": "Atendimento",
    "jobs": false,
    "contato": "suporty"
  },
  {
    "unit": "Alexmar",
    "topic": "Automação industrial e pneumática",
    "city": "Goiânia",
    "source": "https://www.alexmar.com.br/fale-conosco/",
    "role": "Engenharia de aplicação",
    "jobs": false,
    "contato": "alexmar"
  },
  {
    "unit": "Voltax Engenharia",
    "topic": "Energia solar e engenharia elétrica",
    "city": "Goiânia",
    "source": "https://www.voltaxengenharia.com.br/contato",
    "role": "Engenharia",
    "jobs": false,
    "contato": "voltax-engenharia"
  }
]
