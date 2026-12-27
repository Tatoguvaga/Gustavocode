"use strict";
// Behavioral smoke tests using a minimal DOM double; not a visual browser test.
const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const code=name=>fs.readFileSync(name,"utf8");
class El{
 constructor(data={}){Object.assign(this,{dataset:{},children:[],textContent:"",value:"",checked:false,hidden:false,attributes:{},callbacks:{},classes:new Set()},data);
 this.classList={toggle:(x,v)=>{if(v===undefined)v=!this.classes.has(x);v?this.classes.add(x):this.classes.delete(x);},contains:x=>this.classes.has(x)};
 }
 addEventListener(type,fn){this.callbacks[type]=fn;}
 fire(type,override={}){return this.callbacks[type]?.({currentTarget:this,preventDefault(){},...override});}
 setAttribute(x,y){this.attributes[x]=y;}
 getAttribute(x){return this.attributes[x]??null;}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=nodes;}
 reset(){}
 querySelector(s){return this.query(s);}
 querySelectorAll(s){return this.queryAll(s);}
}
function context(nodes={},collection={},options={}){
 const document=new El();document.body=new El();document.querySelector=s=>nodes[s]||null;document.querySelectorAll=s=>collection[s]||[];document.createElement=()=>new El();document.createTextNode=t=>({textContent:t});
 const memory=options.memory||new Map();
 const ctx=vm.createContext({document,window:{location:{}},location:{search:options.search||""},URLSearchParams,sessionStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)},crypto:{randomUUID:()=>"test-id"},FormData:class{constructor(el){this.data=el.formData||{};}get(k){return this.data[k];}}});
 vm.runInContext(code("site.js"),ctx);return ctx;
}
{
 const ids=["preview-page","mock-brand","mock-kicker","mock-heading","mock-desc","mock-cta","mock-footer-title","mock-footer-copy","mock-image","preview-label","open-preview","preview-stage","quote-items","quote-total","quote-whatsapp","quote-feedback","copy-quote"];
 const nodes=Object.fromEntries(ids.map(id=>["#"+id,new El()]));
 const plans=[299,499,799].map((v,i)=>new El({value:String(v),checked:i===0,dataset:{name:["Web básica","Web profesional","Tienda online"][i]}}));
 const extras=[99,149,199,299].map(v=>new El({value:String(v),dataset:{name:"Extra "+v}}));
 const sectors=["barberia","estetica","motos","restaurante"].map(k=>new El({dataset:{sector:k}}));
 const devices=["desktop","mobile"].map(k=>new El({dataset:{device:k}}));
 const filters=["all","barberia","estetica","motos","restaurante"].map(k=>new El({dataset:{filter:k}}));
 const cards=filters.slice(1).map(b=>new El({dataset:{demo:b.dataset.filter}}));
 const form=new El({query:s=>s.includes(":checked")?plans.find(p=>p.checked):plans.find(p=>s.includes('"'+p.value+'"')),queryAll:()=>extras.filter(e=>e.checked)});
 nodes["#quote-form"]=form;
 context(nodes,{"[data-sector]":sectors,"[data-device]":devices,"[data-filter]":filters,"[data-demo]":cards});
 assert.equal(nodes["#quote-total"].textContent,"299 €");
 extras.forEach(e=>e.checked=true);form.fire("change");assert.equal(nodes["#quote-total"].textContent,"1045 €");
 plans[0].checked=false;plans[2].checked=true;form.fire("change");assert.equal(nodes["#quote-total"].textContent,"1545 €");
 assert.match(decodeURIComponent(nodes["#quote-whatsapp"].href),/Tienda online/);
 sectors[2].fire("click");assert.equal(nodes["#preview-page"].dataset.theme,"motos");assert.equal(nodes["#open-preview"].href,"demo.html?sector=motos");
 devices[1].fire("click");assert(nodes["#preview-stage"].classes.has("is-mobile"));
 filters[3].fire("click");assert.equal(cards.filter(c=>!c.hidden).length,1);assert.equal(cards.find(c=>!c.hidden).dataset.demo,"motos");
 filters[0].fire("click");assert.equal(cards.filter(c=>!c.hidden).length,4);
 console.log("Home: preview, device toggle, demo filters, quote calculations and WhatsApp URL OK");
}
for(const sector of ["barberia","estetica","motos","restaurante","__proto__"]){
 const ids=["demo-brand","demo-footer-brand","demo-kicker","demo-heading","demo-description","demo-cta","demo-image","demo-list-title","demo-action","demo-filters","demo-items","demo-service","demo-feedback","demo-form"];
 const nodes=Object.fromEntries(ids.map(id=>["#"+id,new El()]));
 const ctx=context(nodes,{}, {search:"?sector="+sector});
 vm.runInContext(code("demo.js"),ctx);
 assert.equal(nodes["#demo-items"].children.length,3);
 const selected=nodes["#demo-items"].children[0].children.at(-1);selected.fire("click");assert(nodes["#demo-service"].value);
 nodes["#demo-form"].fire("submit");assert.match(nodes["#demo-feedback"].textContent,/Simulación completada/);
}
console.log("Demo: all four sectors, invalid sector fallback, selection and simulated request OK");
{
 const ids=["stat-count","stat-quote","stat-won","stat-open","lead-search","lead-filter","crm-list","crm-empty","lead-form","crm-feedback","reset-demo"];
 const nodes=Object.fromEntries(ids.map(id=>["#"+id,new El()]));
 nodes["#lead-filter"].value="all";
 const memory=new Map([["gustavocode-crm-demo-v1","[]"],["unrelated","keep"]]);
 const ctx=context(nodes,{}, {memory});
 vm.runInContext(code("crm.js"),ctx);
 assert.equal(memory.has("gustavocode-crm-demo-v1"),false);assert.equal(memory.get("unrelated"),"keep");
 assert.equal(nodes["#stat-count"].textContent,"4");
 nodes["#lead-form"].formData={name:"Prueba",sector:"Desconocido",value:"1",status:"Ganado"};nodes["#lead-form"].fire("submit");assert.equal(nodes["#stat-count"].textContent,"4");
 nodes["#lead-form"].formData={name:"x".repeat(81),sector:"Otro",value:"1",status:"Ganado"};nodes["#lead-form"].fire("submit");assert.equal(nodes["#stat-count"].textContent,"4");
 nodes["#lead-form"].formData={name:"Negocio inventado",sector:"Otro",value:"600",status:"Ganado"};
 nodes["#lead-form"].fire("submit");
 assert.equal(nodes["#stat-count"].textContent,"5");assert.equal(memory.has("gustavocode-crm-demo-v1"),false);
 assert.equal(nodes["#stat-won"].textContent,"1198 €");
 nodes["#lead-search"].value="inventado";nodes["#lead-search"].fire("input");assert.equal(nodes["#crm-list"].children.length,1);
 const select=nodes["#crm-list"].children[0].children[1];select.value="Nuevo";select.fire("change");
 assert.equal(nodes["#stat-won"].textContent,"598 €");
 nodes["#reset-demo"].fire("click");assert.equal(nodes["#stat-count"].textContent,"4");
 console.log("CRM: add, filter, change status, update totals, reset OK");
}
{
 const form=new El({formData:{name:"Gustavo",business:"Ejemplo",kind:"Una nueva página web",message:"Demo"}});
 const nodes={"#contact-form":form,"#contact-feedback":new El()};
 const ctx=context(nodes);vm.runInContext(code("contacto.js"),ctx);form.fire("submit");
 assert.match(decodeURIComponent(ctx.window.location.href),/Nombre: Gustavo/);
 const previous=ctx.window.location.href;
 form.formData={name:"Gustavo",business:"Ejemplo",kind:"https://invalid.example",message:"Demo"};form.fire("submit");assert.equal(ctx.window.location.href,previous);
 form.formData={name:"",business:"Ejemplo",kind:"Una nueva página web",message:"Demo"};form.fire("submit");assert.equal(ctx.window.location.href,previous);
 console.log("Contact: pre-filled WhatsApp message OK");
}
