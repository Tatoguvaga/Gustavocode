"use strict";
const states=["Nuevo","Contactado","Presupuesto enviado","Ganado"];
const seed=[
  {id:"sample1",name:"Barbería de ejemplo",sector:"Barbería",value:299,status:"Nuevo"},
  {id:"sample2",name:"Estudio de belleza ficticio",sector:"Estética",value:499,status:"Contactado"},
  {id:"sample3",name:"Concesionario de muestra",sector:"Automoción",value:1248,status:"Presupuesto enviado"},
  {id:"sample4",name:"Restaurante de prueba",sector:"Hostelería",value:598,status:"Ganado"}
];
const sectors=["Barbería","Estética","Automoción","Hostelería","Otro"];
const initial=()=>seed.map(row=>({...row}));
const MAX_LEADS=100;
let leads=initial();
// The public demo deliberately keeps fictitious data in memory only.
// Remove only the previous demo's own session key; no private application data.
try{sessionStorage.removeItem("gustavocode-crm-demo-v1");}catch{}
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
    select.addEventListener("change",()=>{if(states.includes(select.value)){row.status=select.value;}render();}); 
    const amount=document.createElement("strong");amount.textContent=GC.currency(row.value);article.append(info,select,amount);list.append(article);
  });
}
$("#lead-search").addEventListener("input",render);
$("#lead-filter").addEventListener("change",render);
$("#lead-form").addEventListener("submit",event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const field=key=>{const fieldValue=data.get(key);return typeof fieldValue==="string"?fieldValue.trim():"";};
  const name=field("name"),rawValue=field("value"),value=Number(rawValue),status=field("status"),sector=field("sector");
  if(!name||name.length>80||!rawValue||!Number.isSafeInteger(value)||value<0||value>1000000||!states.includes(status)||!sectors.includes(sector)||leads.length>=MAX_LEADS){ $("#crm-feedback").textContent="Revisa los datos de ejemplo.";return;}
  const id=typeof crypto.randomUUID==="function"?crypto.randomUUID():Date.now()+"-"+Math.random();
  leads.push({id,name,sector,value,status});
  event.currentTarget.reset();$("#lead-search").value="";$("#lead-filter").value="all";render();
  $("#crm-feedback").textContent="Oportunidad ficticia añadida.";
});
$("#reset-demo").addEventListener("click",()=>{leads=initial();$("#lead-search").value="";$("#lead-filter").value="all";render();$("#crm-feedback").textContent="Ejemplos restaurados."});
render();
