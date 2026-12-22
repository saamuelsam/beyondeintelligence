/* A4 layout. Coordinates are measured from the top of the page, in points. */
async function buildPlan(data){
 const {PDFDocument,StandardFonts,rgb}=PDFLib
 const doc=await PDFDocument.create()
 const font=await doc.embedFont(StandardFonts.Helvetica)
 const bold=await doc.embedFont(StandardFonts.HelveticaBold)
 const W=595.28,H=841.89,L=40,R=W-L,inner=W-2*L
 let page
 const color=s=>rgb(...s.match(/../g).map(c=>parseInt(c,16)/255))
 const navy=color('080D20'),purple=color('6532DB'),muted=color('414964'),soft=color('F1EFFF'),white=color('FFFFFF'),lilac=color('C4AFFF'),line=color('D6DBEB')
 const clean=value=>value.normalize('NFC').replace(/\s+/g,' ').trim()
 const company=clean(data.company)||tr('Meu negócio','My business'),sector=clean(data.sector)
 try{bold.encodeText(company+sector)}catch{throw new RangeError(tr('Use letras do alfabeto latino, números e pontuação no nome e no setor, sem emojis.','Please use Latin letters, numbers and punctuation in the company and industry fields. Remove any emoji.'))}
 doc.setTitle(tr('Plano de ação | ','Action plan | ')+company)
 doc.setLanguage(tr('pt-BR','en'))
 doc.setAuthor('Beyond Intelligence')
 doc.setSubject(data.name)
 const response=await fetch(document.querySelector('img.logo').src)
 if(!response.ok)throw Error('Logo')
 const logo=await doc.embedPng(await response.arrayBuffer())
 const date=new Date().toLocaleDateString(tr('pt-BR','en-GB'),english?{day:'numeric',month:'short',year:'numeric'}:undefined)
 const box=(x,y,w,h,c)=>page.drawRectangle({x,y:H-y-h,width:w,height:h,color:c})
 const rule=(x,y,x2,y2,c=line,thickness=.7)=>page.drawLine({start:{x,y:H-y},end:{x:x2,y:H-y2},color:c,thickness})
 function text(value,x,y,size=11,f=font,c=navy){
  page.drawText(value,{x,y:H-y-size,size,font:f,color:c})
 }
 function right(value,x,y,size,f=font,c=muted){text(value,x-f.widthOfTextAtSize(value,size),y,size,f,c)}
 function lines(value,width,size,f){
  const out=[]
  let current=''
  for(const word of value.split(' ')){
   if(current&&f.widthOfTextAtSize(current+' '+word,size)>width){out.push(current);current=''}
   if(current)current+=' '
   for(const char of word){
    if(f.widthOfTextAtSize(current+char,size)>width){out.push(current);current=''}
    current+=char
   }
  }
  if(current)out.push(current)
  return out
 }
 function para(value,x,y,width,size=11,f=font,c=muted,leading=size*1.36){
  for(const row of lines(value,width,size,f)){text(row,x,y,size,f,c);y+=leading}
  return y
 }
 function fit(value,x,y,width,pt,maxLines,f=bold,c=navy){
  while(pt>8&&lines(value,width,pt,f).length>maxLines)pt-=.5
  return para(value,x,y,width,pt,f,c,pt*1.16)
 }
 function header(n,height){
  page=doc.addPage([W,H])
  box(0,0,W,height,navy)
  for(let i=0;i<13;i++){
   const x=435+i*9,y=height*.59,dy=height*.35
   const tint=i%3===0?lilac:color('814DFF')
   rule(x,y-dy,x+dy,y,tint,1.1);rule(x+dy,y,x,y+dy,tint,1.1)
  }
  page.drawImage(logo,{x:L,y:H-54,width:142,height:142*logo.height/logo.width})
  box(0,height,W,3,purple)
  rule(L,790,R,790)
  text('Beyond Intelligence',L,805,9,bold)
  text(tr('CNPJ 70.549.261/0001-40','Brazil · CNPJ 70.549.261/0001-40'),145,805,9,font,muted)
  right(date+'     /     0'+n+tr(' de 02',' of 02'),R,805,9,bold,muted)
 }
 header(1,217)
 text(tr('PLANO DE AÇÃO EMPRESARIAL','BUSINESS ACTION PLAN'),L,79,10,bold,lilac)
 const end=fit(company,L,99,385,30,2,bold,white)
 if(sector)fit(sector,L,end+7,385,12,2,font,lilac)
 text(tr('SOLUÇÃO RECOMENDADA','RECOMMENDED SERVICE'),L,250,10,bold,purple)
 fit(data.name,L,269,inner,24,1)
 const row=(label,value,y)=>{
  text(label,L,y,10.5,bold,purple)
  fit(value,L+113,y,inner-113,11.5,2,font,navy)
  rule(L,y+33,R,y+33)
 }
 row(tr('Fase atual','Business stage'),data.phase,321)
 row(tr('Prioridade','Priority'),data.priority,366)
 row(tr('Desafio','Challenge'),data.issue,411)
 row(tr('Experiência','Previous attempts'),data.history,456)
 text(tr('Organização do projeto','Project setup'),L,512,18,bold)
 text(tr('QUEM EXECUTA','PROJECT TEAM'),L,548,9,bold,purple)
 text(tr('DISPONIBILIDADE','TIME AVAILABLE'),L+295,548,9,bold,purple)
 fit(data.team,L,565,270,11.5,2)
 text(data.time,L+295,565,11.5,bold)
 para(data.organization,L,598,inner,11)
 box(L,653,inner,113,soft);box(L,653,3,113,purple)
 text(tr('INDICADOR DE PROGRESSO','PROGRESS METRIC'),L+17,666,9,bold,purple)
 fit(data.metric,L+17,682,inner-34,14,1)
 ;[tr('Valor inicial','Baseline'),tr('Meta','Target'),tr('Resultado','Result')].forEach((label,i)=>{
  const x=L+17+164*i
  text(label,x,710,10,bold,muted)
  const field=doc.getForm().createTextField(label)
  field.setMaxLength(22)
  field.addToPage(page,{x:x,y:H-748,width:145,height:20,borderWidth:0,backgroundColor:soft,textColor:navy})
  field.setFontSize(10)
  rule(x,749,x+145,749,color('A69EC8'))
 })
 header(2,135)
 text(tr('Plano de execução','Implementation plan'),L,68,24,bold,white)
 fit(company,L,103,378,11,1,font,lilac)
 data.stagesPlan.forEach(([title,task,support],i)=>{
  const top=163+185*i
  box(L,top,29,29,purple)
  text('0'+(i+1),L+7,top+6,12,bold,white)
  text(title,L+41,top+2,17,bold)
  right(data.periods[i],R,top+6,11,bold,purple)
  text(tr('Sua ação','Your action'),L,top+44,10.5,bold,purple)
  fit(task,L+104,top+44,inner-104,11.5,4,font,navy)
  text(tr('Apoio da Beyond','Beyond’s role'),L,top+108,10.5,bold,purple)
  fit(support,L+104,top+108,inner-104,11.5,4,font,muted)
  if(i<2)rule(L,top+164,R,top+164)
 })
 box(L,712,inner,59,soft)
 para(tr('Use os prazos como referência para o primeiro teste. Registre os resultados na página anterior e compare períodos equivalentes antes de decidir o próximo passo.','Use this timeline as a guide for your first test. Record the results on the previous page and compare equivalent periods before deciding what to do next.'),L+15,723,inner-30,10.5,font,navy,14)
 return doc.save()
}
async function downloadPlan(data){
 const bytes=await buildPlan(data)
 const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}))
 const link=document.createElement('a')
 const slug=data.company.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'')
 link.download=tr('Plano-de-acao-','Action-plan-')+(slug||'Beyond')+'.pdf'
 link.href=url
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
