const $=s=>document.querySelector(s), art=$('#art')
let seed=15
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const shape="M170 147 L315 147 Q322 147 327 152 L580 405 Q592 417 580 429 L327 682 Q322 687 315 687 L170 687 Q162 687 168 681 L424 425 Q432 417 424 409 L168 153 Q162 147 170 147Z"
let svg='<defs>'
function gradient(id,colors,x=0,y=1){
svg+='<linearGradient id="'+id+'" x2="'+x+'" y2="'+y+'">'+colors.split(' ').map((c,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>'}
gradient('rim','f4eaff 9e75ff 5c22fa f3eaff 9156ff 5522cc efdcff')
gradient('edge','f6eeff 9659ff 34108f 8c41ff 26088f ab72ff f6ebff',.43,1)
gradient('face','c9a8ff 8039ff 3c0fd6 210a79 7732ff 4011bb a95fff',.75,1)
gradient('shine','ffffff 9269ff 320cb0 9765ff ffffff',1,.2)
svg+='<radialGradient id="flare"><stop stop-color="#eeeaff"/><stop offset=".13" stop-color="#aa6aff" stop-opacity=".8"/><stop offset="1" stop-color="#6522ff" stop-opacity="0"/></radialGradient><filter id="blur" x="-60%" y="-400%" width="220%" height="900%"><feGaussianBlur stdDeviation="24"/></filter><path id="plate" d="'+shape+'"/></defs>'
for(let i=0;i<540;i++)svg+='<circle cx="'+(rand()*900-20)+'" cy="'+(rand()*710+70)+'" r="'+(rand()*1.35)+'" fill="#ba9aff" opacity="'+rand()*.67+'"/>'
svg+='<ellipse cx="437" cy="732" rx="315" ry="15" fill="#6a29ff" opacity=".53" filter="url(#blur)"/><ellipse cx="435" cy="728" rx="318" ry="5" fill="url(#flare)" opacity=".56"/>'
svg+='<g id="stack"><use href="#plate" transform="translate(72)" fill="#6912ff" filter="url(#blur)"/>'
for(let i=11;i>=0;i--){
svg+='<g transform="translate('+(i*15-17)+' 0)"><use href="#plate" fill="url(#face)" fill-opacity="'+(i?.23:.85)+'" stroke="url(#rim)" stroke-width="2.2"/><path d="M320 147l9 0 262 260q10 10 0 20L329 687h-9l260-258q12-12 0-24Z" fill="url(#edge)" stroke="url(#rim)" stroke-width=".7"/>'
if(!i)svg+='<path d="M168 153L424 409Q432 417 424 425L168 681L180 681L437 425Q445 417 437 409L180 153Z" fill="url(#edge)"/><use href="#plate" stroke="url(#shine)" stroke-width="3" fill="none"/>'
svg+='</g>'}
for(let [x,y,r] of [[300,148,0],[420,417,45],[570,416,0],[208,686,0],[507,343,45],[430,567,-45],[645,334,45]]){
svg+='<g transform="translate('+x+' '+y+') rotate('+r+')"><circle r="43" fill="url(#flare)" opacity=".63"/><ellipse rx="72" ry="2" fill="url(#flare)"/><circle r="2" fill="white"/></g>'}
art.innerHTML=svg+'</g>'
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches,t=0,x=0,y=0,px=0,py=0,last=0
const stack=$('#stack'),motion=$('#motion')
$('#inicio').onpointermove=e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}
function frame(now){
if(paused)return
if(now-last>30&&scrollY<innerHeight){
t+=.033;last=now;x+=(px-x)*.055;y+=(py-y)*.055
stack.setAttribute('transform','translate('+(x*23)+' '+(y*20+Math.sin(t)*10)+') rotate('+(x*6+Math.sin(t*.62)*2)+' 420 420)')
}
requestAnimationFrame(frame)}
function toggle(){motion.classList.toggle('stop',paused);motion.setAttribute('aria-label',paused?'Reproduzir animação':'Pausar animação');if(!paused)requestAnimationFrame(frame)}
motion.onclick=()=>{paused=!paused;toggle()};toggle()
const menu=$('#menu'),nav=$('nav')
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{if(nav.classList.contains('open'))return closeMenu();nav.classList.add('open');menu.setAttribute('aria-expanded','true');nav.querySelector('a').focus({preventScroll:true})}
nav.onclick=closeMenu
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))closeMenu()})
document.querySelector('.outline').addEventListener('click',closeMenu)
matchMedia('(max-width:760px),(max-width:950px) and (max-height:500px)').addEventListener('change',closeMenu)
const business=document.querySelector('#empreender')
function openBusiness(){
 document.querySelectorAll('.services details').forEach(item=>item.open=item===business)
}
document.querySelector('.outline').addEventListener('click',openBusiness)
if(location.hash==='#empreender')openBusiness()
window.addEventListener('hashchange',()=>{if(location.hash==='#empreender')openBusiness()})
// Each path pairs a specific obstacle with a service, a proposed intervention and a practical first step.
const stages=[
 ['Tenho uma ideia e quero empreender',['idea','launch','product']],
 ['Já comecei e estou conquistando clientes',['launch','sales','ops','product']],
 ['Minha empresa já tem uma operação estabelecida',['ops','sales','growth','product']]
]
const paths={
idea:['Descobrir se a ideia tem mercado','O que você ainda precisa descobrir?',[
 ['Quem teria interesse na minha ideia','empreender','A Beyond ajuda a definir um público inicial e prepara conversas para entender suas necessidades.','Escolha três possíveis clientes e pergunte como resolveram o problema da última vez.'],
 ['Se as pessoas pagariam pela solução','empreender','A Beyond estrutura uma oferta simples para testar o interesse de compradores reais.','Descreva uma entrega, um prazo e um preço. Apresente a proposta a um possível cliente e anote as objeções.'],
 ['Quanto custa tirar a ideia do papel','consultoria','A Beyond ajuda a separar os gastos iniciais dos custos recorrentes e a calcular o volume de vendas necessário para cobri-los.','Liste o que precisa comprar antes de abrir e o que terá de pagar todo mês.']
]],
launch:['Organizar o início do negócio','O que mais dificulta esse começo?',[
 ['Ainda não defini o que vou oferecer','empreender','A Beyond ajuda a transformar suas habilidades e a necessidade do cliente em uma oferta que você possa testar.','Complete a frase “Ajudo este tipo de cliente a resolver este problema com esta entrega”.'],
 ['Não sei onde encontrar os primeiros clientes','marketing','A Beyond identifica onde seu público procura soluções e cria uma mensagem para testar um canal de venda.','Escolha um perfil de cliente e descubra onde ele costuma buscar indicações.'],
 ['Preciso organizar os pedidos e as entregas','consultoria','A Beyond desenha o caminho do pedido até a entrega e define o que precisa ser registrado em cada etapa.','Simule um pedido do início ao fim. Anote os dados necessários e quem cuida de cada tarefa.']
]],
product:['Criar um sistema, aplicativo ou plataforma','Qual é o principal desafio do projeto?',[
 ['Decidir o que vale a pena desenvolver primeiro','consultoria','A Beyond mapeia a jornada do usuário e prioriza as funções essenciais para testar a primeira versão.','Escolha uma tarefa que o usuário precisa concluir. Descreva o início, as etapas e o resultado esperado.'],
 ['Desenvolver uma solução que siga minhas regras de negócio','sistemas','A Beyond cria um protótipo e desenvolve as telas e regras do sistema com base na rotina de quem vai usá-lo.','Descreva um caso comum e uma exceção que o sistema precisa saber tratar.'],
 ['Conectar ferramentas que hoje funcionam separadas','sistemas','A Beyond avalia as integrações disponíveis e desenvolve a troca de dados entre as ferramentas.','Liste os sistemas envolvidos e escolha uma informação que precisa passar de um para o outro.']
]],
sales:['Atrair clientes ou fechar mais vendas','Onde as vendas estão travando?',[
 ['Poucas pessoas chegam até a empresa','marketing','A Beyond ajusta a mensagem da oferta e testa canais para atrair pessoas com o perfil de cliente que você procura.','Descubra como os últimos clientes conheceram a empresa e compare os canais que geraram vendas.'],
 ['As conversas não avançam para a compra','consultoria','A Beyond revisa o atendimento e as propostas para identificar em que ponto a negociação perde força.','Revise cinco conversas que não viraram venda e anote a última dúvida de cada cliente.'],
 ['Os contatos se perdem entre mensagens e planilhas','sistemas','A Beyond integra os canais de entrada a um sistema de vendas para registrar cada oportunidade, responsável e retorno.','Reúna os contatos desta semana e marque quais ainda precisam de uma resposta.']
]],
ops:['Reduzir atrasos e trabalho manual','O que mais consome tempo na rotina?',[
 ['Copiar os mesmos dados entre sistemas','sistemas','A Beyond conecta as ferramentas para que um único registro alimente as etapas seguintes.','Acompanhe um pedido e marque cada campo que precisa ser digitado mais de uma vez.'],
 ['Ler documentos ou responder perguntas repetidas','ia','A Beyond pode usar IA para classificar mensagens, extrair dados e preparar respostas para revisão humana.','Separe dez exemplos sem dados pessoais e anote qual resposta ou informação espera em cada caso.'],
 ['Descobrir quem é responsável por cada tarefa','consultoria','A Beyond organiza as etapas do trabalho, define responsáveis e estabelece como acompanhar os prazos.','Escolha uma entrega atrasada e identifique em qual passagem de uma pessoa para outra houve espera.']
]],
growth:['Aumentar a capacidade da empresa','O que limita a expansão hoje?',[
 ['Dependo de decisões concentradas em poucas pessoas','consultoria','A Beyond ajuda a definir quais decisões podem ser delegadas e quais critérios a equipe deve seguir.','Liste três decisões recorrentes e escreva o que alguém precisaria saber para tomar uma delas.'],
 ['O sistema atual não acompanha o volume de pedidos','sistemas','A Beyond investiga onde o sistema falha e desenvolve melhorias ou módulos sob medida para suportar o volume necessário.','Registre um horário de pico, o número de pedidos e a etapa em que ocorre a lentidão.'],
 ['A equipe não dá conta de analisar tantas solicitações','ia','A Beyond desenvolve uma triagem com IA para agrupar solicitações e encaminhar casos que exigem avaliação humana.','Separe exemplos de solicitações comuns e urgentes e anote como distinguir cada grupo.']
]]
}
const quiz=$('#quiz')
let step=0,answers=[],company='',sector=''
const readiness=[
 ['Ainda não testei nenhuma solução','Registre o ponto de partida antes de mudar a rotina.','A Beyond organiza as hipóteses e ajuda a escolher uma para testar.'],
 ['Já tentei resolver, mas não medi o resultado','Recupere um exemplo do que já tentou e descreva o que ficou sem resposta.','A Beyond revisa a tentativa anterior e define uma forma de comparar os resultados.'],
 ['Tenho registros e sei onde a tentativa falhou','Separe um caso em que a tentativa falhou e outro em que funcionou melhor.','A Beyond compara os dois casos e identifica o que precisa mudar no próximo teste.']
]
const owners=[
 ['Vou conduzir o projeto por conta própria','Reserve um horário fixo na agenda e registre o que descobriu ao fim de cada sessão.'],
 ['Vou trabalhar com uma equipe pequena','Escolham uma pessoa para conduzir o teste e outra para revisar o resultado.'],
 ['O projeto envolve várias áreas','Defina um responsável por área e combine quem decide se o teste deve avançar.']
]
const time=[
 ['Até 2 horas por semana','Divida o teste em sessões curtas e concentre cada sessão em um único caso.'],
 ['De 3 a 5 horas por semana','Separe um período para executar o teste e outro para revisar os resultados da semana.'],
 ['Mais de 5 horas por semana','Faça uma rodada inicial, ajuste um detalhe e repita o teste com outro grupo de casos.']
]
const schedule=[
 ['Na próxima semana',['Dias 1 e 2','Dias 3 a 7','Semana 2']],
 ['Nas próximas duas semanas',['Semana 1','Semana 2','Semana 3']],
 ['Ao longo do próximo mês',['Semana 1','Semanas 2 a 4','Semana 5']]
]
const metrics={
 idea:['Pessoas que confirmam ter o problema','Pessoas que aceitam testar a oferta','Custo estimado por entrega'],
 launch:['Pedidos de orçamento recebidos','Primeiras vendas concluídas','Tempo para atender um pedido'],
 product:['Tempo para concluir a tarefa principal','Tarefas concluídas sem ajuda','Erros por tentativa'],
 sales:['Novas conversas com potenciais clientes','Propostas que viram vendas','Tempo até o primeiro retorno'],
 ops:['Tempo por tarefa','Casos que exigem retrabalho','Entregas concluídas no prazo'],
 growth:['Pedidos atendidos por semana','Tempo de espera por decisão','Solicitações pendentes no fim da semana']
}
const pilot={
 idea:['Apresente a oferta a possíveis clientes e anote o que eles aceitariam testar.','A Beyond revisa as objeções e ajuda a decidir se vale ajustar o público, o preço ou a oferta.'],
 launch:['Faça uma simulação completa, do primeiro contato até a entrega. Anote onde surgiram dúvidas.','A Beyond transforma o que funcionou em um roteiro para os primeiros atendimentos.'],
 product:['Peça a alguém que execute a tarefa principal em um protótipo ou roteiro em papel. Observe onde a pessoa precisa de ajuda.','A Beyond prioriza correções e define o que entra na próxima versão do sistema.'],
 sales:['Teste uma mudança na abordagem com um grupo de potenciais clientes e acompanhe cada conversa até o próximo retorno.','A Beyond compara as etapas da venda e aponta onde ajustar a mensagem ou o acompanhamento.'],
 ops:['Aplique a mudança a uma tarefa recorrente e confira o resultado antes de repeti-la em outros casos.','A Beyond revisa as exceções e documenta a rotina para que a equipe possa repeti-la.'],
 growth:['Teste a mudança em uma parte da operação, com um limite de volume definido e uma forma de voltar ao processo anterior.','A Beyond analisa a capacidade observada e sugere quais etapas podem ser ampliadas com segurança.']
}
function getQuestions(){
 const stage=stages[answers[0]],key=stage?.[1][answers[1]],path=paths[key]
 return [
 ['Em que fase está o seu negócio?',stages.map(s=>s[0])],
 ['Qual é a sua prioridade agora?',stage?.[1].map(k=>paths[k][0])],
 [path?.[1],path?.[2].map(o=>o[0])],
 ['O que você já tentou para resolver esse desafio?',readiness.map(o=>o[0])],
 ['Quem vai colocar o plano em prática?',owners.map(o=>o[0])],
 ['Quanto tempo vocês têm para o projeto?',time.map(o=>o[0])],
 ['Quando você quer concluir o primeiro teste?',schedule.map(o=>o[0])],
 ['Qual indicador você quer acompanhar primeiro?',metrics[key]]
 ]
}
function showPlan(){
 const [phase,priority,challenge,r,o,t,d,m]=answers
 const focus=stages[phase][1][priority],path=paths[focus]
 const [issue,key,help,action]=path[2][challenge]
 const service=document.getElementById(key),name=service.querySelector('summary').textContent
 const metric=metrics[focus][m],periods=schedule[d][1]
 const stagesPlan=[
 ['Preparar o teste',action+' '+readiness[r][1],readiness[r][2]],
 ['Testar em pequena escala',pilot[focus][0]+' '+time[t][1],help],
 ['Revisar e decidir','Compare o indicador com o ponto de partida em períodos equivalentes. Se ainda não houver histórico, use esta rodada como referência. Decida o que manter, ajustar ou interromper.',pilot[focus][1]]
 ]
 const cards=stagesPlan.map(([title,task,support],i)=>'<article><small>'+periods[i]+'</small><h4>'+title+'</h4><p><strong>Sua ação</strong></p><p>'+task+'</p><p><strong>Apoio da Beyond</strong></p><p>'+support+'</p></article>').join('')
 quiz.innerHTML='<div id="report"><small>Beyond Intelligence · Plano de ação</small><h3 tabindex="-1">'+name+'</h3><p><b>Prioridade</b> · '+path[0]+'</p><p><b>Desafio</b> · '+issue+'</p><div class="first"><h4>Como organizar o trabalho</h4><p>'+owners[o][1]+'</p><p><b>Disponibilidade</b> · '+time[t][0]+'</p></div><div class="plansteps">'+cards+'</div><div class="first"><h4>Indicador escolhido</h4><p><b>'+metric+'</b></p><p>Antes do teste, defina uma meta e registre o valor atual. Ao final, anote o novo valor e o que pode ter influenciado a diferença.</p></div><p class="note">Os prazos sugeridos orientam o primeiro teste e a revisão. Ajuste o calendário à complexidade do projeto.</p></div><div class="actions"><button class="back" id="revise">Revisar respostas</button><button class="back" id="again">Refazer</button><a class="back" href="#'+key+'">Conhecer a solução</a></div><form id="exportPlan"><h4>Personalize seu PDF</h4><p>Inclua o nome e o setor da empresa, se quiser. Estes dados ficam no seu navegador.</p><div class="companyFields"><label>Nome da empresa<input id="company" maxlength="64" autocomplete="organization" placeholder="Sua empresa"></label><label>Setor de atuação<input id="sector" maxlength="48" placeholder="Ex. Tecnologia"></label></div><button class="primary" id="savePlan">Baixar plano em PDF</button><p role="status" id="downloadStatus"></p></form>'

 $('#company').value=company
 $('#sector').value=sector
 $('#exportPlan').oninput=()=>{company=$('#company').value;sector=$('#sector').value}
 $('#exportPlan').onsubmit=async event=>{
  event.preventDefault()
  const button=$('#savePlan'),status=$('#downloadStatus')
  button.disabled=true
  status.textContent='Preparando seu PDF…'
  try{
   await downloadPlan({company:$('#company').value.trim(),sector:$('#sector').value.trim(),name,priority:path[0],issue,metric,phase:stages[phase][0],team:owners[o][0],organization:owners[o][1],time:time[t][0],periods,stagesPlan,history:readiness[r][0]})
   status.textContent='PDF gerado. Confira os downloads do navegador.'
  }catch(error){
   status.textContent=error instanceof RangeError?error.message:'Não foi possível criar o PDF. Confira a conexão e tente novamente.'
  }finally{button.disabled=false}
 }
 quiz.querySelector('a').onclick=()=>showService(service)
 $('#again').onclick=()=>{answers=[];company='';sector='';step=0;renderQuiz()}
 $('#revise').onclick=()=>{step=0;renderQuiz()}
}
function renderQuiz(move=true){
 const questions=getQuestions(),total=questions.length
 $('#diagnostico').classList.toggle('complete',step===total)
 if(step===total)showPlan()
 else{
  const [question,choices]=questions[step]
  const options=choices.map((label,i)=>'<label class="choice"><input type="radio" name="option" required value="'+i+'" '+(answers[step]===i?'checked':'')+'>'+label+'</label>').join('')
  quiz.innerHTML='<small id="progress">Pergunta '+(step+1)+' de '+total+'</small><div class="track" aria-hidden="true">'+questions.map((_,n)=>'<i class="'+(n<=step?'on':'')+'"></i>').join('')+'</div><form><h3 id="question" tabindex="-1" aria-describedby="progress">'+question+'</h3><div role="radiogroup" aria-labelledby="question">'+options+'</div><div class="actions">'+(step?'<button type="button" class="back">Voltar</button>':'')+'<button class="primary" type="submit" '+(answers[step]===undefined?'disabled':'')+'>'+(step===total-1?'Ver meu plano':'Continuar')+'</button></div></form>'
  const form=quiz.querySelector('form')
  form.onchange=()=>{
   const index=Number(form.elements.option.value)
   if(index!==answers[step]){if(step<2)answers.length=step;answers[step]=index}
   form.querySelector('[type=submit]').disabled=false
  }
  form.onsubmit=e=>{e.preventDefault();if(answers[step]!==undefined){step++;renderQuiz()}}
  if(step)form.querySelector('.back').onclick=()=>{step--;renderQuiz()}
 }
 if(move){
  quiz.querySelector('h3').focus({preventScroll:true})
  const rect=quiz.getBoundingClientRect()
  if(rect.top<0||rect.bottom>innerHeight)quiz.scrollIntoView({block:'start',behavior:'instant'})
 }
}
renderQuiz(false)

function showService(service){
 document.querySelectorAll('.services details').forEach(item=>item.open=item===service)
 service.querySelector('summary').focus({preventScroll:true})
}
$('#serviceLinks').onclick=e=>{
 const a=e.target.closest('a')
 if(a)showService(document.getElementById(a.hash.slice(1)))
}
$('#year').textContent=new Date().getFullYear()
const info={
 privacy:['Privacidade no diagnóstico','O diagnóstico funciona no seu navegador. As respostas são usadas para montar o plano de ação. O nome e o setor da empresa são opcionais e servem apenas para personalizar o PDF. O formulário não envia esses dados nem suas respostas à Beyond.','Ao refazer o diagnóstico ou recarregar a página, você perde as respostas anteriores. Se baixar o plano, uma cópia ficará no seu dispositivo.','O acesso ao site é gerenciado pela plataforma de hospedagem. Este aviso descreve o funcionamento do diagnóstico.'],
 terms:['Termos de uso','O diagnóstico oferece sugestões iniciais com base nas respostas selecionadas. O resultado não constitui uma proposta comercial, orçamento ou garantia de desempenho.','Os prazos se referem a um teste inicial. Escopo, custos e condições de qualquer projeto com a Beyond dependem de avaliação e acordo específicos.','Você pode baixar o plano e compartilhá-lo com a sua equipe para orientar o planejamento do negócio.']
}
document.querySelectorAll('[data-info]').forEach(btn=>btn.onclick=()=>{
 const [title,...paragraphs]=info[btn.dataset.info]
 $('#infoTitle').textContent=title
 $('#infoText').innerHTML=paragraphs.map(p=>'<p>'+p+'</p>').join('')
 $('#info').showModal()
})
