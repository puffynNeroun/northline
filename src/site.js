import {validateBrief,formatBrief,matchesCategory} from "./brief.js";

const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll("[data-category]")];
for (const button of filters) {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    let visible = 0;
    for (const item of filters) item.setAttribute("aria-pressed", String(item===button));
    for (const card of cards) {
      card.hidden = !matchesCategory(card.dataset.category,selected);
      if (!card.hidden) visible++;
    }
    const status = document.querySelector("#filter-status");
    if (status) status.textContent = `${visible} concept${visible===1?"":"s"} shown.`;
  });
}

const form = document.querySelector("#brief-form");
if (form) {
  const fields = ["client","email","service","budget","details"];
  const status = document.querySelector("#brief-status");
  const fieldset = document.querySelector("#brief-fields");
  function clearField(key) {
    form.elements.namedItem(key).removeAttribute("aria-invalid");
    document.querySelector("#"+key+"-error").textContent = "";
  }
  for (const key of fields) {
    const field = form.elements.namedItem(key);
    field.addEventListener("input",()=>{clearField(key);status.textContent="";});
  }
  form.addEventListener("submit",event=>{
    event.preventDefault();
    status.textContent="";
    for (const key of fields) clearField(key);
    const raw=Object.fromEntries(new FormData(form));
    const {errors,valid}=validateBrief(raw);
    if (!valid) {
      for (const [key,message] of Object.entries(errors)) {
        form.elements.namedItem(key).setAttribute("aria-invalid","true");
        document.querySelector("#"+key+"-error").textContent=message;
      }
      form.elements.namedItem(Object.keys(errors)[0]).focus();
      status.textContent="Please review the highlighted fields.";
      return;
    }
    try {
      const blob=new Blob([formatBrief(raw)],{type:"text/plain;charset=utf-8"});
      const url=URL.createObjectURL(blob);
      const link=document.createElement("a");
      link.href=url;link.download="northline-project-brief.txt";
      document.body.append(link);
      try {link.click();} finally {link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
      status.textContent="Brief generated. Check your downloads. Nothing was sent to a server.";
    } catch {
      status.textContent="Could not generate the download. Your information is still in the form.";
    }
  });
  fieldset.disabled = false;
}
