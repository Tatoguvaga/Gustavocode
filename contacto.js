"use strict";
$("#contact-form").addEventListener("submit",event=>{
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name=String(data.get("name")).trim(), message=String(data.get("message")).trim();
  if(!name||!message){$("#contact-feedback").textContent="Completa el nombre y los detalles del proyecto.";return;}
  const text = ["Hola Gustavo, me gustaría hablar sobre un proyecto.","Nombre: "+name,"Negocio: "+(String(data.get("business")).trim()||"No indicado"),"Interés: "+data.get("kind"),"Detalles: "+message].join("\n");
  const url=GC.whatsapp+encodeURIComponent(text);
  $("#contact-feedback").textContent="Se va a abrir WhatsApp para que puedas revisar y enviar tu mensaje.";
  window.location.href=url;
});
