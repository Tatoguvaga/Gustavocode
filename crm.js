"use strict";
const states=["Nuevo","Contactado","Presupuesto enviado","Ganado"];
const seed=[
  {id:"sample1",name:"Barbería de ejemplo",sector:"Barbería",value:299,status:"Nuevo"},
  {id:"sample2",name:"Estudio de belleza ficticio",sector:"Estética",value:499,status:"Contactado"},
  {id:"sample3",name:"Concesionario de muestra",sector:"Automoción",value:1248,status:"Presupuesto enviado"},
  {id:"sample4",name:"Restaurante de prueba",sector:"Hostelería",value:598,status:"Ganado"}
];
const storageKey="gustavocode-crm-demo-v1";
const initial=()=>seed.map(row=>({...row}));
function validLead(row){return row&&typeof row.id==="string"&&typeof row.name==="string"&&typeof row.sector==="string"&&Number.isFinite(row.value)&&row.value>=0&&states.includes(row.status);}
let leads=initial();
try{
  const stored=JSON.parse(sessionStorage.getItem(storageKey)||"null");
  if(Array.isArray(stored)&&stored.every(validLead))leads=stored.map(row=>({...row,sector:row.sector==="Restauración"?"Hostelería":row.sector}));
}catch{}
function save(){try{sessionStorage.setItem(storageKey,JSON.stringify(leads));}catch{}}
function render(){
  $("#stat-count").textContent=String(leads.length);
  $("#stat-quote").textContent=GC.currency(leads.filter(x=>["Presupuesto enviado","Ganado"].includes(x.status)).reduce((a,b)=>a+b.value,0));
  $("#stat-won").textContent=GC.currency(leads.filter(x=>x.status==="Ganado").reduce((a,b)=>a+b.value,0));
  $("#stat-open").textContent=String(leads.filter(x=>["Nuevo","Contactado"].includes(x.status)).length);
  const search=$("#lead-search").value.trim().toLocaleLowerCase("es");
  const status=$("#lead-filter").value;
  const filtered=leads.filter(row=>(status==="all"||row.status===status)&&(!search||(row.name+" "+row.sector).toLocaleLowerCase("es").includes(search)));
  const list=$("#crm-list");list.replaceChildren();$("#crm-empty").hidden=filtered.length>0;
  filtered.forEach(row=>{
    const article=document.createElement("article");article.className="lead-row";
    const info=document.createElement("div"),name=document.createElement("h3"),sector=document.createElement("small");
    name.textContent=row.name;sector.textContent=row.sector;info.append(name,sector);
    const select=document.createElement("select");select.setAttribute("aria-label","Estado de "+row.name);
    states.forEach(state=>{const option=document.createElement("option");option.value=state;option.textContent=state;option.selected=state===row.status;select.append(option);});
    select.addEventListener("change",()=>{row.status=select.value;save();render();}); 
    const amount=document.createElement("strong");amount.textContent=GC.currency(row.value);article.append(info,select,amount);list.append(article);
  });
}
$("#lead-search").addEventListener("input",render);
$("#lead-filter").addEventListener("change",render);
$("#lead-form").addEventListener("submit",event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const name=String(data.get("name")).trim(),value=Number(data.get("value")),status=String(data.get("status"));
  if(!name||!Number.isFinite(value)||value<0||value>1000000||!states.includes(status)){ $("#crm-feedback").textContent="Revisa los datos de ejemplo.";return;}
  const id=typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random();
  leads.push({id,name,sector:String(data.get("sector")),value,status});save();
  event.currentTarget.reset();$("#lead-search").value="";$("#lead-filter").value="all";render();
  $("#crm-feedback").textContent="Oportunidad ficticia añadida.";
});
$("#reset-demo").addEventListener("click",()=>{leads=initial();save();$("#lead-search").value="";$("#lead-filter").value="all";render();$("#crm-feedback").textContent="Ejemplos restaurados."});
render();
