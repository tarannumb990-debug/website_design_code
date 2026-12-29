// Fictional sales records for practice.
const data = [
{invoice:"INV001",product:"Laptop",person:"Aman",qty:2,price:45000,profit:9000},
{invoice:"INV002",product:"Mouse",person:"Neha",qty:10,price:500,profit:1500},
{invoice:"INV003",product:"Keyboard",person:"Ravi",qty:5,price:1200,profit:1800},
{invoice:"INV004",product:"Monitor",person:"Sara",qty:3,price:8500,profit:4500},
{invoice:"INV005",product:"Printer",person:"Aman",qty:2,price:12000,profit:4000},
{invoice:"INV006",product:"Headphones",person:"Neha",qty:8,price:1500,profit:2400}
];
const money = n => n.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
const sales = r => r.qty*r.price;
document.getElementById("total").textContent=money(data.reduce((s,r)=>s+sales(r),0));
document.getElementById("orders").textContent=data.length;
document.getElementById("profit").textContent=money(data.reduce((s,r)=>s+r.profit,0));
function render(query=""){
const rows=data.filter(r=>(r.product+" "+r.person).toLowerCase().includes(query.toLowerCase()));
const body=document.getElementById("records");
body.replaceChildren();
for(const r of rows){
const tr=document.createElement("tr");
for(const value of [r.invoice,r.product,r.person,r.qty,money(sales(r)),money(r.profit)]){
const td=document.createElement("td");td.textContent=value;tr.appendChild(td);
}
body.appendChild(tr);
}
}
document.getElementById("search").addEventListener("input",e=>render(e.target.value));
render();