export const services = Object.freeze({website:"Website",product:"Digital product",identity:"Brand identity"});
export const budgets = Object.freeze({"under-3k":"Under $3,000","3k-10k":"$3,000–$10,000","10k-plus":"$10,000+",undecided:"Not decided yet"});
const clean = value => typeof value === "string" ? value.trim() : "";
export function validateBrief(raw = {}) {
  const values = {client:clean(raw.client),email:clean(raw.email),service:clean(raw.service),budget:clean(raw.budget),details:clean(raw.details)};
  const errors = {};
  if (!values.client || values.client.length > 100 || /[\r\n]/.test(values.client)) errors.client = "Enter your name (1–100 characters).";
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!Object.hasOwn(services,values.service)) errors.service = "Choose a service.";
  if (!Object.hasOwn(budgets,values.budget)) errors.budget = "Choose a budget range.";
  if (values.details.length < 20 || values.details.length > 2000) errors.details = "Enter 20–2,000 characters about your goals.";
  return {values,errors,valid:Object.keys(errors).length===0};
}
export function formatBrief(raw) {
  const {values:v,valid}=validateBrief(raw);
  if (!valid) throw new TypeError("Invalid project brief");
  return ["NORTHLINE / PROJECT BRIEF","",`Name: ${v.client}`,`Email: ${v.email}`,`Service: ${services[v.service]}`,`Budget: ${budgets[v.budget]}`,"","Project goals:",v.details,"","Generated locally by the Northline demo. No data was submitted.",""].join("\n");
}
export function matchesCategory(category,filter) {
  return filter==="all" || category===filter;
}
