"use strict";

const GC = {
  whatsapp: "https://wa.me/34603330174?text=",
  currency: n => Number(n).toLocaleString("es-ES") + " €",
  sectors: {
    barberia: {
      label: "Barbería", brand: "CORTE&CO.", kicker: "BARBERÍA DE AUTOR", heading: ["Un corte.", "Tu estilo."], description: "Una experiencia hecha para ti.", cta: "Reservar cita ↗",
      footerTitle: "Estilo y precisión", footerCopy: "Corte · Barba · Cuidado", demoHeading: "Tu estilo, a tu manera.", demoDescription: "Un espacio pensado para cuidar cada detalle: corte, barba y un momento para ti.", listTitle:"Nuestros servicios", action:"Solicitar cita de ejemplo",
      items: [{name:"Corte clásico",category:"Corte",detail:"Corte, lavado y acabado",price:"18 €"},{name:"Arreglo de barba",category:"Barba",detail:"Perfilado y afeitado",price:"12 €"},{name:"Corte + barba",category:"Corte",detail:"Servicio completo",price:"27 €"}]
    },
    estetica: {
      label:"Estética", brand:"LUNA STUDIO",kicker:"BELLEZA Y BIENESTAR",heading:["Cuida tus","pequeños rituales."],description:"Belleza que refleja tu esencia.",cta:"Reservar tratamiento ↗",footerTitle:"Tu momento",footerCopy:"Uñas · Piel · Bienestar",demoHeading:"Belleza para sentirte tú.",demoDescription:"Tratamientos de uñas y cuidado personal en un ambiente tranquilo y elegante.",listTitle:"Tratamientos",action:"Solicitar cita de ejemplo",
      items:[{name:"Manicura semipermanente",category:"Uñas",detail:"Preparación y acabado duradero",price:"24 €"},{name:"Pedicura spa",category:"Uñas",detail:"Cuidado y relajación",price:"32 €"},{name:"Limpieza facial",category:"Facial",detail:"Tratamiento de cuidado de la piel",price:"45 €"}]
    },
    motos: {
      label:"Motos",brand:"MOTOR NORTE",kicker:"MOTOCICLETAS · CATÁLOGO",heading:["Tu próxima","aventura."],description:"Encuentra tu moto ideal.",cta:"Explorar catálogo ↗",footerTitle:"Elige tu camino",footerCopy:"Sport · Naked · Touring",demoHeading:"Encuentra la moto que va contigo.",demoDescription:"Explora un catálogo de ejemplo, compara tipos de moto y solicita información.",listTitle:"Catálogo de demostración",action:"Solicitar información de ejemplo",
      items:[{name:"Naked 700",category:"Naked",detail:"700 cc · Modelo ficticio · Uso urbano",price:"6.900 €"},{name:"Sport 900",category:"Sport",detail:"900 cc · Modelo ficticio · Carretera",price:"9.500 €"},{name:"Touring 800",category:"Touring",detail:"800 cc · Modelo ficticio · Viajes",price:"8.750 €"}]
    },
    restaurante: {
      label:"Restaurante",brand:"OLIVA",kicker:"COCINA MEDITERRÁNEA",heading:["Sabor que","se comparte."],description:"Ingredientes de temporada.",cta:"Ver la carta ↗",footerTitle:"Cocina con alma",footerCopy:"Entrantes · Principales · Postres",demoHeading:"Sabores que cuentan historias.",demoDescription:"Cocina mediterránea de temporada, platos para compartir y sobremesas sin prisa.",listTitle:"Nuestra carta de ejemplo",action:"Solicitar mesa de ejemplo",
      items:[{name:"Burrata y tomate",category:"Entrantes",detail:"Albahaca, aceite de oliva y pan artesanal",price:"12 €"},{name:"Pasta de setas",category:"Principales",detail:"Pasta fresca, setas y queso curado",price:"19 €"},{name:"Tiramisú",category:"Postres",detail:"Café, crema de mascarpone y cacao",price:"7 €"}]
    }
  }
};
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));

const menuButton = $(".menu-toggle");
const menu = $("#navigation");
if (menuButton && menu) {
  function setMenu(open){menuButton.setAttribute("aria-expanded",String(open));menu.classList.toggle("is-open",open);}
  menuButton.addEventListener("click",()=>setMenu(menuButton.getAttribute("aria-expanded")!=="true"));
  $$("a",menu).forEach(link=>link.addEventListener("click",()=>setMenu(false)));
  document.addEventListener("keydown",event=>{if(event.key==="Escape" && menuButton.getAttribute("aria-expanded")==="true"){setMenu(false);menuButton.focus();}});
}
const year = $("#year");
if(year) year.textContent = new Date().getFullYear();

const preview = $("#preview-page");
if(preview){
  const render = key => {
    if(!Object.hasOwn(GC.sectors,key))return;
    const data=GC.sectors[key];
    preview.dataset.theme=key;
    $("#mock-brand").textContent=data.brand;
    $("#mock-kicker").textContent=data.kicker;
    const heading=$("#mock-heading");
    heading.replaceChildren(document.createTextNode(data.heading[0]),document.createElement("br"),document.createTextNode(data.heading[1]));
    $("#mock-desc").textContent=data.description;
    $("#mock-cta").textContent=data.cta;
    $("#mock-footer-title").textContent=data.footerTitle;
    $("#mock-footer-copy").textContent=data.footerCopy;
    $("#mock-image").className="mock-image sector-image sector-"+key;
    $("#preview-label").textContent="Vista interactiva · "+data.label;
    $("#open-preview").href="demo.html?sector="+key;
    $$("[data-sector]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.sector===key)));
  };
  $$("[data-sector]").forEach(b=>b.addEventListener("click",()=>render(b.dataset.sector)));
  $$("[data-device]").forEach(b=>b.addEventListener("click",()=>{
    $("#preview-stage").classList.toggle("is-mobile",b.dataset.device==="mobile");
    $$("[data-device]").forEach(other=>{
      other.classList.toggle("is-active",other===b);
      other.setAttribute("aria-pressed",String(other===b));
    });
  }));
}
$$("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  $$("[data-filter]").forEach(other=>other.setAttribute("aria-pressed",String(other===b)));
  $$("[data-demo]").forEach(card=>card.hidden=b.dataset.filter!=="all" && b.dataset.filter!==card.dataset.demo);
}));

const quoteForm=$("#quote-form");
if (quoteForm) {
  const items=$("#quote-items"), total=$("#quote-total"), feedback=$("#quote-feedback");
  let quoteText="";
  function updateQuote(){
    const plan=$('input[name="plan"]:checked',quoteForm);
    if(!plan){feedback.textContent="Selecciona un tipo de web.";return;}
    const choices=[plan,...$$('input[name="extra"]:checked',quoteForm)];
    let sum=0;items.replaceChildren();
    choices.forEach(input=>{
      const amount=Number(input.value);sum+=amount;
      const li=document.createElement("li"),name=document.createElement("span"),price=document.createElement("strong");
      name.textContent=input.dataset.name;price.textContent=GC.currency(amount);li.append(name,price);items.append(li);
    });
    total.textContent=GC.currency(sum);
    quoteText="Hola Gustavo, me interesa este presupuesto orientativo de GustavoCode:\n"+choices.map(i=>"- "+i.dataset.name+": "+GC.currency(i.value)).join("\n")+"\nTotal inicial: "+GC.currency(sum)+"\nQuisiera confirmar alcance, IVA y costes recurrentes.";
    $("#quote-whatsapp").href=GC.whatsapp+encodeURIComponent(quoteText);
    feedback.textContent="";
  }
  quoteForm.addEventListener("change",updateQuote);
  $$("[data-plan]").forEach(a=>a.addEventListener("click",()=>{
    const choice=$('input[name="plan"][value="'+a.dataset.plan+'"]',quoteForm);
    if(choice){choice.checked=true;updateQuote();}
  }));
  $("#copy-quote").addEventListener("click",async()=>{
    try {
      if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(quoteText);
      else {
        const input=document.createElement("textarea");input.value=quoteText;input.className="clipboard-copy-helper";document.body.append(input);input.select();
        const ok=document.execCommand("copy");input.remove();if(!ok)throw Error("copy");
      }
      feedback.textContent="Estimación copiada.";
    } catch { feedback.textContent="No se pudo copiar. Puedes enviarla por WhatsApp."; }
  });
  updateQuote();
}
