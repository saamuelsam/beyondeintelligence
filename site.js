const english=document.documentElement.lang==='en'
function tr(pt,en){return english?en:pt}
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
function toggle(){motion.classList.toggle('stop',paused);motion.setAttribute('aria-label',paused?tr('Reproduzir animação','Play animation'):tr('Pausar animação','Pause animation'));if(!paused)requestAnimationFrame(frame)}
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
 [tr('Tenho uma ideia e quero empreender','I have an idea and want to start a business'),['idea','launch','product']],
 [tr('Já comecei e estou conquistando clientes','I’ve launched and I’m winning my first customers'),['launch','sales','ops','product']],
 [tr('Minha empresa já tem uma operação estabelecida','I run an established business'),['ops','sales','growth','product']]
]
const paths={
idea:[tr('Descobrir se a ideia tem mercado','Find out if there’s demand for my idea'),tr('O que você ainda precisa descobrir?','What do you still need to learn?'),[
 [tr('Quem teria interesse na minha ideia','Who might be interested in my idea'),'empreender',tr('A Beyond ajuda a definir um público inicial e prepara conversas para entender suas necessidades.','Beyond helps you identify an initial audience and plan conversations to understand their needs.'),tr('Escolha três possíveis clientes e pergunte como resolveram o problema da última vez.','Choose three potential customers and ask how they solved the problem last time.')],
 [tr('Se as pessoas pagariam pela solução','Whether people would pay for the solution'),'empreender',tr('A Beyond estrutura uma oferta simples para testar o interesse de compradores reais.','Beyond helps you design a simple offer to test with real buyers.'),tr('Descreva uma entrega, um prazo e um preço. Apresente a proposta a um possível cliente e anote as objeções.','Describe what you will deliver, when and at what price. Present the offer to a potential customer and record their objections.')],
 [tr('Quanto custa tirar a ideia do papel','How much it will cost to get started'),'consultoria',tr('A Beyond ajuda a separar os gastos iniciais dos custos recorrentes e a calcular o volume de vendas necessário para cobri-los.','Beyond separates startup expenses from recurring costs and estimates how much you need to sell to break even.'),tr('Liste o que precisa comprar antes de abrir e o que terá de pagar todo mês.','List what you need to buy before launch and what you will pay for every month.')]
]],
launch:[tr('Organizar o início do negócio','Set up my business'),tr('O que mais dificulta esse começo?','What’s making it hard to get started?'),[
 [tr('Ainda não defini o que vou oferecer','I’m still deciding what to offer'),'empreender',tr('A Beyond ajuda a transformar suas habilidades e a necessidade do cliente em uma oferta que você possa testar.','Beyond helps you turn your skills and a customer need into an offer you can test.'),tr('Complete a frase “Ajudo este tipo de cliente a resolver este problema com esta entrega”.','Complete this sentence. “I help this type of customer solve this problem by providing this product or service.”')],
 [tr('Não sei onde encontrar os primeiros clientes','I don’t know where to find my first customers'),'marketing',tr('A Beyond identifica onde seu público procura soluções e cria uma mensagem para testar um canal de venda.','Beyond finds out where your audience looks for solutions and creates a message to test one sales channel.'),tr('Escolha um perfil de cliente e descubra onde ele costuma buscar indicações.','Pick a customer profile and find out where those people usually go for recommendations.')],
 [tr('Preciso organizar os pedidos e as entregas','I need to organize orders and deliveries'),'consultoria',tr('A Beyond desenha o caminho do pedido até a entrega e define o que precisa ser registrado em cada etapa.','Beyond maps the process from order to delivery and identifies what to record at each step.'),tr('Simule um pedido do início ao fim. Anote os dados necessários e quem cuida de cada tarefa.','Walk through a sample order from start to finish. Note the information needed and who handles each task.')]
]],
product:[tr('Criar um sistema, aplicativo ou plataforma','Build a system, app or platform'),tr('Qual é o principal desafio do projeto?','What is the biggest challenge for your project?'),[
 [tr('Decidir o que vale a pena desenvolver primeiro','Deciding what to build first'),'consultoria',tr('A Beyond mapeia a jornada do usuário e prioriza as funções essenciais para testar a primeira versão.','Beyond maps the user journey and prioritizes the features you need to test a first version.'),tr('Escolha uma tarefa que o usuário precisa concluir. Descreva o início, as etapas e o resultado esperado.','Choose one task the user needs to complete. Describe where it starts, each step and the expected outcome.')],
 [tr('Desenvolver uma solução que siga minhas regras de negócio','Building a solution around my business rules'),'sistemas',tr('A Beyond cria um protótipo e desenvolve as telas e regras do sistema com base na rotina de quem vai usá-lo.','Beyond creates a prototype and develops screens and business rules around the way people will use the system.'),tr('Descreva um caso comum e uma exceção que o sistema precisa saber tratar.','Describe a typical case and an exception the system must handle.')],
 [tr('Conectar ferramentas que hoje funcionam separadas','Connecting tools that currently work separately'),'sistemas',tr('A Beyond avalia as integrações disponíveis e desenvolve a troca de dados entre as ferramentas.','Beyond evaluates available integrations and builds a way for your tools to exchange data.'),tr('Liste os sistemas envolvidos e escolha uma informação que precisa passar de um para o outro.','List the systems involved and choose one piece of information that needs to move between them.')]
]],
sales:[tr('Atrair clientes ou fechar mais vendas','Attract customers or close more sales'),tr('Onde as vendas estão travando?','Where is your sales process getting stuck?'),[
 [tr('Poucas pessoas chegam até a empresa','Too few people find my business'),'marketing',tr('A Beyond ajusta a mensagem da oferta e testa canais para atrair pessoas com o perfil de cliente que você procura.','Beyond refines your message and tests channels to reach the customers you want to attract.'),tr('Descubra como os últimos clientes conheceram a empresa e compare os canais que geraram vendas.','Find out how recent customers discovered your business and compare the channels that generated sales.')],
 [tr('As conversas não avançam para a compra','Conversations rarely turn into purchases'),'consultoria',tr('A Beyond revisa o atendimento e as propostas para identificar em que ponto a negociação perde força.','Beyond reviews customer interactions and proposals to see where sales conversations lose momentum.'),tr('Revise cinco conversas que não viraram venda e anote a última dúvida de cada cliente.','Review five conversations that did not lead to a sale and note the last question each customer asked.')],
 [tr('Os contatos se perdem entre mensagens e planilhas','Leads get lost across messages and spreadsheets'),'sistemas',tr('A Beyond integra os canais de entrada a um sistema de vendas para registrar cada oportunidade, responsável e retorno.','Beyond connects incoming channels to a sales system that records each opportunity, who owns it and when to follow up.'),tr('Reúna os contatos desta semana e marque quais ainda precisam de uma resposta.','Gather this week’s leads and flag anyone still waiting for a reply.')]
]],
ops:[tr('Reduzir atrasos e trabalho manual','Reduce delays and manual work'),tr('O que mais consome tempo na rotina?','What takes up the most time?'),[
 [tr('Copiar os mesmos dados entre sistemas','Copying the same information between systems'),'sistemas',tr('A Beyond conecta as ferramentas para que um único registro alimente as etapas seguintes.','Beyond connects your tools so that entering data once supplies the next steps in the process.'),tr('Acompanhe um pedido e marque cada campo que precisa ser digitado mais de uma vez.','Follow one order and mark each field someone has to enter more than once.')],
 [tr('Ler documentos ou responder perguntas repetidas','Reading documents or answering recurring questions'),'ia',tr('A Beyond pode usar IA para classificar mensagens, extrair dados e preparar respostas para revisão humana.','Beyond can use AI to sort messages, extract data and draft replies for human review.'),tr('Separe dez exemplos sem dados pessoais e anote qual resposta ou informação espera em cada caso.','Collect ten examples without personal data. Note the information or reply you expect in each case.')],
 [tr('Descobrir quem é responsável por cada tarefa','Finding out who is responsible for each task'),'consultoria',tr('A Beyond organiza as etapas do trabalho, define responsáveis e estabelece como acompanhar os prazos.','Beyond organizes the steps, assigns responsibilities and sets up a way to track deadlines.'),tr('Escolha uma entrega atrasada e identifique em qual passagem de uma pessoa para outra houve espera.','Pick a late delivery and identify the handoff where work stalled.')]
]],
growth:[tr('Aumentar a capacidade da empresa','Increase capacity'),tr('O que limita a expansão hoje?','What is limiting your growth?'),[
 [tr('Dependo de decisões concentradas em poucas pessoas','Too many decisions depend on a few people'),'consultoria',tr('A Beyond ajuda a definir quais decisões podem ser delegadas e quais critérios a equipe deve seguir.','Beyond helps you decide what to delegate and which criteria your team should use.'),tr('Liste três decisões recorrentes e escreva o que alguém precisaria saber para tomar uma delas.','List three recurring decisions and write down what someone would need to know to make one of them.')],
 [tr('O sistema atual não acompanha o volume de pedidos','My current system can’t keep up with order volume'),'sistemas',tr('A Beyond investiga onde o sistema falha e desenvolve melhorias ou módulos sob medida para suportar o volume necessário.','Beyond investigates where the system struggles and builds improvements or custom modules to handle the required volume.'),tr('Registre um horário de pico, o número de pedidos e a etapa em que ocorre a lentidão.','Record one peak period, the number of orders and the step where performance slows.')],
 [tr('A equipe não dá conta de analisar tantas solicitações','My team can’t review all the requests we receive'),'ia',tr('A Beyond desenvolve uma triagem com IA para agrupar solicitações e encaminhar casos que exigem avaliação humana.','Beyond develops AI tools to group requests and flag cases that need human judgment.'),tr('Separe exemplos de solicitações comuns e urgentes e anote como distinguir cada grupo.','Collect examples of routine and urgent requests and note how to tell them apart.')]
]]
}
const quiz=$('#quiz')
let step=0,answers=[],company='',sector=''
const readiness=[
 [tr('Ainda não testei nenhuma solução','I haven’t tested a solution yet'),tr('Registre o ponto de partida antes de mudar a rotina.','Record your starting point before changing the process.'),tr('A Beyond organiza as hipóteses e ajuda a escolher uma para testar.','Beyond helps you identify your assumptions and choose one to test.')],
 [tr('Já tentei resolver, mas não medi o resultado','I’ve tried something but didn’t measure the outcome'),tr('Recupere um exemplo do que já tentou e descreva o que ficou sem resposta.','Find an example of a previous attempt and list the questions it left unanswered.'),tr('A Beyond revisa a tentativa anterior e define uma forma de comparar os resultados.','Beyond reviews what you tried and defines a way to compare outcomes.')],
 [tr('Tenho registros e sei onde a tentativa falhou','I have records and know where the attempt failed'),tr('Separe um caso em que a tentativa falhou e outro em que funcionou melhor.','Choose one case that went wrong and another that went better.'),tr('A Beyond compara os dois casos e identifica o que precisa mudar no próximo teste.','Beyond compares both cases and identifies what to change in your next test.')]
]
const owners=[
 [tr('Vou conduzir o projeto por conta própria','I’ll manage the project myself'),tr('Reserve um horário fixo na agenda e registre o que descobriu ao fim de cada sessão.','Set aside a regular time and record what you learned after each session.')],
 [tr('Vou trabalhar com uma equipe pequena','I’ll work with a small team'),tr('Escolham uma pessoa para conduzir o teste e outra para revisar o resultado.','Choose one person to run the test and another to review the results.')],
 [tr('O projeto envolve várias áreas','Several departments will be involved'),tr('Defina um responsável por área e combine quem decide se o teste deve avançar.','Assign one lead per department and agree on who decides whether to proceed.')]
]
const time=[
 [tr('Até 2 horas por semana','Up to 2 hours a week'),tr('Divida o teste em sessões curtas e concentre cada sessão em um único caso.','Break the test into short sessions and focus on one case at a time.')],
 [tr('De 3 a 5 horas por semana','3 to 5 hours a week'),tr('Separe um período para executar o teste e outro para revisar os resultados da semana.','Reserve time to run the test and a separate session to review the week’s results.')],
 [tr('Mais de 5 horas por semana','More than 5 hours a week'),tr('Faça uma rodada inicial, ajuste um detalhe e repita o teste com outro grupo de casos.','Run an initial test, change one detail and repeat it with a different set of cases.')]
]
const schedule=[
 [tr('Na próxima semana','Within a week'),[tr('Dias 1 e 2','Days 1 and 2'),tr('Dias 3 a 7','Days 3 to 7'),tr('Semana 2','Week 2')]],
 [tr('Nas próximas duas semanas','Within two weeks'),[tr('Semana 1','Week 1'),tr('Semana 2','Week 2'),tr('Semana 3','Week 3')]],
 [tr('Ao longo do próximo mês','Within a month'),[tr('Semana 1','Week 1'),tr('Semanas 2 a 4','Weeks 2 to 4'),tr('Semana 5','Week 5')]]
]
const metrics={
 idea:[tr('Pessoas que confirmam ter o problema','People who confirm they have the problem'),tr('Pessoas que aceitam testar a oferta','People willing to try the offer'),tr('Custo estimado por entrega','Estimated cost per delivery')],
 launch:[tr('Pedidos de orçamento recebidos','Quote requests received'),tr('Primeiras vendas concluídas','Sales to first-time customers'),tr('Tempo para atender um pedido','Time to fulfill an order')],
 product:[tr('Tempo para concluir a tarefa principal','Time to complete the main task'),tr('Tarefas concluídas sem ajuda','Tasks completed without help'),tr('Erros por tentativa','Errors per attempt')],
 sales:[tr('Novas conversas com potenciais clientes','New conversations with potential customers'),tr('Propostas que viram vendas','Proposals that turn into sales'),tr('Tempo até o primeiro retorno','Time to first response')],
 ops:[tr('Tempo por tarefa','Time per task'),tr('Casos que exigem retrabalho','Cases requiring rework'),tr('Entregas concluídas no prazo','On-time deliveries')],
 growth:[tr('Pedidos atendidos por semana','Orders fulfilled per week'),tr('Tempo de espera por decisão','Time spent waiting for a decision'),tr('Solicitações pendentes no fim da semana','Open requests at the end of the week')]
}
const pilot={
 idea:[tr('Apresente a oferta a possíveis clientes e anote o que eles aceitariam testar.','Present your offer to potential customers and record what they would be willing to try.'),tr('A Beyond revisa as objeções e ajuda a decidir se vale ajustar o público, o preço ou a oferta.','Beyond reviews objections and helps you decide whether to change your audience, price or offer.')],
 launch:[tr('Faça uma simulação completa, do primeiro contato até a entrega. Anote onde surgiram dúvidas.','Run through the entire process from first contact to delivery. Record where questions come up.'),tr('A Beyond transforma o que funcionou em um roteiro para os primeiros atendimentos.','Beyond turns what worked into a guide for your first customer interactions.')],
 product:[tr('Peça a alguém que execute a tarefa principal em um protótipo ou roteiro em papel. Observe onde a pessoa precisa de ajuda.','Ask someone to complete the main task using a prototype or a paper walkthrough. Observe where they need help.'),tr('A Beyond prioriza correções e define o que entra na próxima versão do sistema.','Beyond prioritizes fixes and defines what goes into the next version.')],
 sales:[tr('Teste uma mudança na abordagem com um grupo de potenciais clientes e acompanhe cada conversa até o próximo retorno.','Try one change in your approach with a group of potential customers and follow each conversation through the next reply.'),tr('A Beyond compara as etapas da venda e aponta onde ajustar a mensagem ou o acompanhamento.','Beyond compares sales stages and identifies where to adjust messaging or follow-up.')],
 ops:[tr('Aplique a mudança a uma tarefa recorrente e confira o resultado antes de repeti-la em outros casos.','Apply the change to one recurring task and check the result before trying other cases.'),tr('A Beyond revisa as exceções e documenta a rotina para que a equipe possa repeti-la.','Beyond reviews exceptions and documents the process so your team can repeat it.')],
 growth:[tr('Teste a mudança em uma parte da operação, com um limite de volume definido e uma forma de voltar ao processo anterior.','Test the change in one part of the operation. Limit the volume and keep a way to return to the previous process.'),tr('A Beyond analisa a capacidade observada e sugere quais etapas podem ser ampliadas com segurança.','Beyond reviews the capacity you observed and recommends what to expand next.')]
}
function getQuestions(){
 const stage=stages[answers[0]],key=stage?.[1][answers[1]],path=paths[key]
 return [
 [tr('Em que fase está o seu negócio?','What stage is your business at?'),stages.map(s=>s[0])],
 [tr('Qual é a sua prioridade agora?','What is your top priority right now?'),stage?.[1].map(k=>paths[k][0])],
 [path?.[1],path?.[2].map(o=>o[0])],
 [tr('O que você já tentou para resolver esse desafio?','What have you tried so far?'),readiness.map(o=>o[0])],
 [tr('Quem vai colocar o plano em prática?','Who will put the plan into action?'),owners.map(o=>o[0])],
 [tr('Quanto tempo vocês têm para o projeto?','How much time can you set aside?'),time.map(o=>o[0])],
 [tr('Quando você quer concluir o primeiro teste?','When would you like to finish the first test?'),schedule.map(o=>o[0])],
 [tr('Qual indicador você quer acompanhar primeiro?','Which metric would you like to track first?'),metrics[key]]
 ]
}
function showPlan(){
 const [phase,priority,challenge,r,o,t,d,m]=answers
 const focus=stages[phase][1][priority],path=paths[focus]
 const [issue,key,help,action]=path[2][challenge]
 const service=document.getElementById(key),name=service.querySelector('summary').textContent
 const metric=metrics[focus][m],periods=schedule[d][1]
 const stagesPlan=[
 [tr('Preparar o teste','Prepare the test'),action+' '+readiness[r][1],readiness[r][2]],
 [tr('Testar em pequena escala','Run a small pilot'),pilot[focus][0]+' '+time[t][1],help],
 [tr('Revisar e decidir','Review and decide'),tr('Compare o indicador com o ponto de partida em períodos equivalentes. Se ainda não houver histórico, use esta rodada como referência. Decida o que manter, ajustar ou interromper.','Compare the metric with your baseline over equivalent periods. If you have no previous data, use this round as your baseline. Decide what to keep, change or stop.'),pilot[focus][1]]
 ]
 const cards=stagesPlan.map(([title,task,support],i)=>'<article><small>'+periods[i]+'</small><h4>'+title+'</h4><p><strong>'+tr('Sua ação','Your action')+'</strong></p><p>'+task+'</p><p><strong>'+tr('Apoio da Beyond','How Beyond helps')+'</strong></p><p>'+support+'</p></article>').join('')
 quiz.innerHTML='<div id="report"><small>'+tr('Beyond Intelligence · Plano de ação','Beyond Intelligence · Action plan')+'</small><h3 tabindex="-1">'+name+'</h3><p><b>'+tr('Prioridade','Priority')+'</b> · '+path[0]+'</p><p><b>'+tr('Desafio','Challenge')+'</b> · '+issue+'</p><div class="first"><h4>'+tr('Como organizar o trabalho','How to organize the work')+'</h4><p>'+owners[o][1]+'</p><p><b>'+tr('Disponibilidade','Time available')+'</b> · '+time[t][0]+'</p></div><div class="plansteps">'+cards+'</div><div class="first"><h4>'+tr('Indicador escolhido','Your selected metric')+'</h4><p><b>'+metric+'</b></p><p>'+tr('Antes do teste, defina uma meta e registre o valor atual. Ao final, anote o novo valor e o que pode ter influenciado a diferença.','Before the test, set a target and record your starting value. Afterward, record the new value and what may have influenced the change.')+'</p></div><p class="note">'+tr('Os prazos sugeridos orientam o primeiro teste e a revisão. Ajuste o calendário à complexidade do projeto.','The suggested timeline covers your first test and review. Adjust it to the complexity of the project.')+'</p></div><div class="actions"><button class="back" id="revise">'+tr('Revisar respostas','Review answers')+'</button><button class="back" id="again">'+tr('Refazer','Start over')+'</button><a class="back" href="#'+key+'">'+tr('Conhecer a solução','Explore this service')+'</a></div><form id="exportPlan"><h4>'+tr('Personalize seu PDF','Customize your PDF')+'</h4><p>'+tr('Inclua o nome e o setor da empresa, se quiser. Estes dados ficam no seu navegador.','You can add your company name and industry. These optional details stay in your browser.')+'</p><div class="companyFields"><label>'+tr('Nome da empresa','Company name')+'<input id="company" maxlength="64" autocomplete="organization" placeholder="'+tr('Sua empresa','Your company')+'"></label><label>'+tr('Setor de atuação','Industry')+'<input id="sector" maxlength="48" placeholder="'+tr('Ex. Tecnologia','e.g. Technology')+'"></label></div><button class="primary" id="savePlan">'+tr('Baixar plano em PDF','Download action plan (PDF)')+'</button><p role="status" id="downloadStatus"></p></form>'

 $('#company').value=company
 $('#sector').value=sector
 $('#exportPlan').oninput=()=>{company=$('#company').value;sector=$('#sector').value}
 $('#exportPlan').onsubmit=async event=>{
  event.preventDefault()
  const button=$('#savePlan'),status=$('#downloadStatus')
  button.disabled=true
  status.textContent=tr('Preparando seu PDF…','Preparing your PDF…')
  try{
   await downloadPlan({company:$('#company').value.trim(),sector:$('#sector').value.trim(),name,priority:path[0],issue,metric,phase:stages[phase][0],team:owners[o][0],organization:owners[o][1],time:time[t][0],periods,stagesPlan,history:readiness[r][0]})
   status.textContent=tr('PDF gerado. Confira os downloads do navegador.','PDF ready. Check your browser downloads.')
  }catch(error){
   status.textContent=error instanceof RangeError?error.message:tr('Não foi possível criar o PDF. Confira a conexão e tente novamente.','We couldn’t create your PDF. Check your connection and try again.')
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
  quiz.innerHTML='<small id="progress">'+tr('Pergunta ','Question ')+''+(step+1)+tr(' de ',' of ')+total+'</small><div class="track" aria-hidden="true">'+questions.map((_,n)=>'<i class="'+(n<=step?'on':'')+'"></i>').join('')+'</div><form><h3 id="question" tabindex="-1" aria-describedby="progress">'+question+'</h3><div role="radiogroup" aria-labelledby="question">'+options+'</div><div class="actions">'+(step?'<button type="button" class="back">'+tr('Voltar','Back')+'</button>':'')+'<button class="primary" type="submit" '+(answers[step]===undefined?'disabled':'')+'>'+(step===total-1?tr('Ver meu plano','View my plan'):tr('Continuar','Continue'))+'</button></div></form>'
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
const info=english?{
 privacy:['Assessment privacy','The assessment runs in your browser. Your answers determine your action plan. Your company name and industry are optional and only personalize your PDF. The form does not send your answers or these details to Beyond.','Starting over or reloading the page clears your answers. A downloaded plan stays on your device.','Our hosting provider manages access to the site. This notice covers how the assessment works.'],
 terms:['Terms of use','The assessment gives initial suggestions based on your answers. It does not constitute a commercial proposal, a quote or a guarantee of results.','Timelines cover an initial test. The scope, costs and terms of any project with Beyond require a separate review and agreement.','You may download your plan and share it with your team for business planning.']
}:{
 privacy:['Privacidade no diagnóstico','O diagnóstico funciona no seu navegador. As respostas são usadas para montar o plano de ação. O nome e o setor da empresa são opcionais e servem apenas para personalizar o PDF. O formulário não envia esses dados nem suas respostas à Beyond.','Ao refazer o diagnóstico ou recarregar a página, você perde as respostas anteriores. Se baixar o plano, uma cópia ficará no seu dispositivo.','O acesso ao site é gerenciado pela plataforma de hospedagem. Este aviso descreve o funcionamento do diagnóstico.'],
 terms:['Termos de uso','O diagnóstico oferece sugestões iniciais com base nas respostas selecionadas. O resultado não constitui uma proposta comercial, orçamento ou garantia de desempenho.','Os prazos se referem a um teste inicial. Escopo, custos e condições de qualquer projeto com a Beyond dependem de avaliação e acordo específicos.','Você pode baixar o plano e compartilhá-lo com a sua equipe para orientar o planejamento do negócio.']
}
document.querySelectorAll('[data-info]').forEach(btn=>btn.onclick=()=>{
 const [title,...paragraphs]=info[btn.dataset.info]
 $('#infoTitle').textContent=title
 $('#infoText').innerHTML=paragraphs.map(p=>'<p>'+p+'</p>').join('')
 $('#info').showModal()
})
const mobileLaunch=document.createElement('a')
mobileLaunch.href='#empreender'
mobileLaunch.className='mobileLaunch'
mobileLaunch.textContent=tr('Quero empreender','Start a business')
mobileLaunch.onclick=openBusiness
nav.append(mobileLaunch)
document.querySelectorAll('.goals button').forEach(button=>{
 button.addEventListener('click',()=>{
  document.querySelectorAll('.goals button').forEach(option=>{
   const selected=option===button
   option.setAttribute('aria-pressed',String(selected))
   document.getElementById(option.getAttribute('aria-controls')).hidden=!selected
  })
 })
})
