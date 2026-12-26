"use strict";
const requested=new URLSearchParams(location.search).get("sector");
const sector=Object.hasOwn(GC.sectors,requested)?requested:"barberia";
const demo=GC.sectors[sector];
document.body.dataset.sector=sector;
document.title=demo.brand+" · Demo GustavoCode";
$("#demo-brand").textContent=demo.brand;
$("#demo-footer-brand").textContent=demo.brand;
$("#demo-kicker").textContent=demo.kicker;
$("#demo-heading").textContent=demo.demoHeading;
$("#demo-description").textContent=demo.demoDescription;
$("#demo-cta").textContent=sector==="motos"?"Ver catálogo ↗":sector==="restaurante"?"Descubrir la carta ↗":"Descubrir servicios ↗";
$("#demo-image").className="demo-hero-img sector-image sector-"+sector;
$("#demo-image").setAttribute("aria-label","Fotografía de ambientación: "+demo.label);
$("#demo-list-title").textContent=demo.listTitle;
$("#demo-action").textContent=demo.action;
const filterContainer=$("#demo-filters"), itemContainer=$("#demo-items"), selection=$("#demo-service");
let filter="Todas";
const categories=["Todas",...new Set(demo.items.map(item=>item.category))];
categories.forEach(category=>{
  const button=document.createElement("button");button.type="button";button.textContent=category;button.setAttribute("aria-pressed",String(category===filter));
  button.addEventListener("click",()=>{filter=category;$$("button",filterContainer).forEach(b=>b.setAttribute("aria-pressed",String(b===button)));showItems();});
  filterContainer.append(button);
});
demo.items.forEach(item=>{const option=document.createElement("option");option.value=item.name;option.textContent=item.name;selection.append(option);});
function showItems(){
  itemContainer.replaceChildren();
  demo.items.filter(item=>filter==="Todas"||item.category===filter).forEach(item=>{
    const article=document.createElement("article");article.className="catalog-item";
    const tag=document.createElement("small"),title=document.createElement("h3"),detail=document.createElement("p"),price=document.createElement("strong"),button=document.createElement("a");
    tag.textContent=item.category;title.textContent=item.name;detail.textContent=item.detail;price.textContent=item.price;
    button.className="demo-button";button.href="#demo-contact";button.textContent="Seleccionar ↗";
    button.addEventListener("click",()=>{selection.value=item.name;$("#demo-feedback").textContent="";});
    article.append(tag,title,detail,price,button);itemContainer.append(article);
  });
}
showItems();
$("#demo-form").addEventListener("submit",event=>{
  event.preventDefault();
  $("#demo-feedback").textContent="Simulación completada: "+selection.value+". No se ha enviado ninguna solicitud real.";
});
