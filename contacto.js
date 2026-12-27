"use strict";
const contactKinds=["Una nueva página web","Renovar mi web","Catálogo o tienda","CRM o aplicación web","Mantenimiento","Otro proyecto"];
$("#contact-form").addEventListener("submit",event=>{
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const field=key=>{const value=data.get(key);return typeof value==="string"?value.trim():"";};
  const name=field("name"),business=field("business"),kind=field("kind"),message=field("message");
  if(!name||name.length>80||business.length>120||!message||message.length>1500||!contactKinds.includes(kind)){
    $("#contact-feedback").textContent="Revisa el nombre, la opción y los detalles del proyecto.";return;
  }
  const text = ["Hola Gustavo, me gustaría hablar sobre un proyecto.","Nombre: "+name,"Negocio: "+(business||"No indicado"),"Interés: "+kind,"Detalles: "+message].join("\n");
  const url=GC.whatsapp+encodeURIComponent(text);
  $("#contact-feedback").textContent="Se va a abrir WhatsApp para que puedas revisar y enviar tu mensaje.";
  window.location.href=url;
});
