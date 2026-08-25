let products=[
{name:"Premium Product A",price:1200,commission:180,category:"Featured"},
{name:"Smart Product B",price:850,commission:125,category:"Popular"},
{name:"Daily Product C",price:650,commission:95,category:"New"}];

const TELEGRAM_SUPPORT="https://t.me/your_support_username";
document.getElementById("telegram").href=TELEGRAM_SUPPORT;

function render(){
 const phtml=products.map((p,i)=>`<article class="product"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>Product price: ৳${Number(p.price).toLocaleString()}</p><div class="commission">+৳${Number(p.commission).toLocaleString()} commission</div></article>`).join("");
 document.getElementById("productList").innerHTML=phtml;
 document.getElementById("earningList").innerHTML=phtml;
 document.getElementById("adminProducts").innerHTML=products.map((p,i)=>`<article class="product"><h3>${p.name}</h3><p>৳${p.price} • Commission ৳${p.commission}</p><button onclick="removeProduct(${i})">Remove</button></article>`).join("");
}
function addProduct(){
 const name=document.getElementById("pname").value.trim(); const price=Number(document.getElementById("price").value); const commission=Number(document.getElementById("commission").value);
 if(!name||!price||!commission){alert("সব তথ্য দিন");return}
 products.push({name,price,commission,category:"Daily"}); render(); alert("Product added");
}
function removeProduct(i){products.splice(i,1);render()}
function copyRef(){navigator.clipboard?.writeText("OSE-TNV-2026");alert("Referral code copied")}
function demo(msg){alert(msg+" (Demo)")}
function logout(){alert("Demo logout")}
render();