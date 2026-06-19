/*==================================
KEBOOEN KEYANG
SCRIPT.JS
==================================*/

// ===============================
// LOADING
// ===============================

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loading").style.display="none";

},1000);

});

// ===============================
// ELEMENT
// ===============================

const cartButton=document.getElementById("cartButton");
const closeCart=document.getElementById("closeCart");
const cartPanel=document.getElementById("cartPanel");

const cartItems=document.getElementById("cartItems");
const cartCount=document.getElementById("cartCount");
const totalPrice=document.getElementById("totalPrice");

const checkout=document.getElementById("checkout");

const searchInput=document.getElementById("searchInput");

let cart=[];

// ===============================
// LOCAL STORAGE
// ===============================

if(localStorage.getItem("cart")){

cart=JSON.parse(localStorage.getItem("cart"));

renderCart();

}

// ===============================
// OPEN CART
// ===============================

cartButton.onclick=()=>{

cartPanel.classList.add("active");

}

// ===============================
// CLOSE CART
// ===============================

closeCart.onclick=()=>{

cartPanel.classList.remove("active");

}

// ===============================
// SEARCH
// ===============================

searchInput.addEventListener("keyup",()=>{

let value=searchInput.value.toLowerCase();

document.querySelectorAll(".card").forEach(card=>{

let nama=card.dataset.name.toLowerCase();

if(nama.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

// ===============================
// TAMBAH PRODUK
// ===============================

document.querySelectorAll(".buy-btn").forEach(btn=>{

btn.onclick=()=>{

const card=btn.parentElement.parentElement;

const id=card.dataset.id;

const nama=card.dataset.name;

const harga=parseInt(card.dataset.price);

const gambar=card.querySelector("img").src;

let cek=cart.find(x=>x.id==id);

if(cek){

cek.qty++;

}else{

cart.push({

id:id,

name:nama,

price:harga,

image:gambar,

qty:1

});

}

saveCart();

renderCart();

}

});

// ===============================
// SAVE CART
// ===============================

function saveCart(){

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

}

// ===============================
// RENDER CART
// ===============================

function renderCart(){

cartItems.innerHTML="";

let total=0;

let jumlah=0;

if(cart.length==0){

cartItems.innerHTML="<p>Keranjang masih kosong.</p>";

cartCount.innerHTML=0;

totalPrice.innerHTML="0";

return;

}

cart.forEach((item,index)=>{

total+=item.price*item.qty;

jumlah+=item.qty;

cartItems.innerHTML+=`

<div class="cart-item">

<img src="${item.image}">

<div class="cart-info">

<h4>${item.name}</h4>

<p>

Rp ${item.price.toLocaleString("id-ID")}

</p>

<div class="qty-box">

<button
class="qty-btn"
onclick="minusQty(${index})">

-

</button>

<span>

${item.qty}

</span>

<button
class="qty-btn"
onclick="plusQty(${index})">

+

</button>

</div>

<button
class="remove-btn"
onclick="removeItem(${index})">

Hapus

</button>

</div>

</div>

`;

});

cartCount.innerHTML=jumlah;

totalPrice.innerHTML=

total.toLocaleString("id-ID");

saveCart();

}

/*==================================
QTY
==================================*/

function plusQty(index){

    cart[index].qty++;

    renderCart();

}

function minusQty(index){

    cart[index].qty--;

    if(cart[index].qty<=0){

        cart.splice(index,1);

    }

    renderCart();

}

function removeItem(index){

    cart.splice(index,1);

    renderCart();

}

/*==================================
CHECKOUT
==================================*/

let timer;
let timeLeft=300;

checkout.onclick=()=>{

    if(cart.length==0){

        alert("Keranjang masih kosong!");

        return;

    }

    document
    .getElementById("qrisPopup")
    .classList.add("show");

    document
    .getElementById("qrisTotal")
    .innerHTML=totalPrice.innerHTML;

    startTimer();

}

/*==================================
TIMER
==================================*/

function startTimer(){

clearInterval(timer);

timeLeft=300;

timer=setInterval(()=>{

let menit=Math.floor(timeLeft/60);

let detik=timeLeft%60;

document.getElementById("timer").innerHTML=

`${String(menit).padStart(2,"0")}:${String(detik).padStart(2,"0")}`;

timeLeft--;

if(timeLeft<0){

clearInterval(timer);

document.getElementById("timer").innerHTML="EXPIRED";

document.getElementById("paidBtn").disabled=true;

document.getElementById("paidBtn").innerHTML=

"QRIS Kadaluarsa";

}

},1000);

}

/*==================================
BATAL
==================================*/

document
.getElementById("cancelBtn")
.onclick=()=>{

clearInterval(timer);

document
.getElementById("qrisPopup")
.classList.remove("show");

}

/*==================================
PEMBAYARAN BERHASIL
==================================*/

document
.getElementById("paidBtn")
.onclick=()=>{

clearInterval(timer);

document
.getElementById("qrisPopup")
.classList.remove("show");

buatStruk();

}

/*==================================
BUAT STRUK
==================================*/

function buatStruk(){

let invoice="INV-"+Date.now();

let tanggal=new Date().toLocaleString("id-ID");

let html=`

<h3 style="text-align:center;color:#2e7d32;">

🌿 Keboen Keyang

</h3>

<hr>

<p><b>Invoice :</b> ${invoice}</p>

<p><b>Tanggal :</b> ${tanggal}</p>

<p><b>Metode :</b> QRIS</p>

<hr>

`;

let total=0;

cart.forEach(item=>{

let subtotal=item.price*item.qty;

total+=subtotal;

html+=`

<p>

${item.name}

<br>

${item.qty} x Rp ${item.price.toLocaleString("id-ID")}

=

<b>

Rp ${subtotal.toLocaleString("id-ID")}

</b>

</p>

`;

});

html+=`

<hr>

<h2>

Total :

Rp ${total.toLocaleString("id-ID")}

</h2>

<p style="color:green;">

<b>

STATUS : LUNAS ✅

</b>

</p>

`;

document.getElementById("receiptContent").innerHTML=html;

document.getElementById("receiptPopup").classList.add("show");

/* SIMPAN RIWAYAT */

let history=JSON.parse(localStorage.getItem("history"))||[];

history.push({

invoice:invoice,

tanggal:tanggal,

total:total,

items:cart

});

localStorage.setItem(

"history",

JSON.stringify(history)

);

/* KOSONGKAN KERANJANG */

cart=[];

renderCart();

}

/*==================================
TUTUP STRUK
==================================*/

function closeReceipt(){

document.getElementById("receiptPopup")

.classList.remove("show");

}

/*==================================
PRINT
==================================*/

document.getElementById("printBtn")

.onclick=()=>{

window.print();

}

/*==================================
DOWNLOAD PDF
==================================*/

document.getElementById("downloadBtn")

.onclick=()=>{

alert(

"Silakan pilih 'Save as PDF' saat jendela print muncul."

);

window.print();

}

/*==================================
RIWAYAT PESANAN
==================================*/

function tampilkanRiwayat(){

let history=JSON.parse(localStorage.getItem("history"))||[];

const riwayat=document.getElementById("historyList");

if(!riwayat) return;

riwayat.innerHTML="";

if(history.length===0){

riwayat.innerHTML="<p>Belum ada transaksi.</p>";

return;

}

history.reverse().forEach(data=>{

let card=document.createElement("div");

card.className="history-card";

card.innerHTML=`

<h3>${data.invoice}</h3>

<p>${data.tanggal}</p>

<h4>

Rp ${Number(data.total).toLocaleString("id-ID")}

</h4>

`;

riwayat.appendChild(card);

});

}

tampilkanRiwayat();

/*==================================
NOTIFIKASI
==================================*/

function showToast(text){

let toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=text;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},300);

},2500);

}

/*==================================
UPDATE TOMBOL BELI
==================================*/

document.querySelectorAll(".buy-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

showToast("✅ Produk berhasil ditambahkan ke keranjang");

});

});

/*==================================
TUTUP POPUP
==================================*/

window.onclick=(e)=>{

const qris=document.getElementById("qrisPopup");

const receipt=document.getElementById("receiptPopup");

if(e.target===qris){

qris.classList.remove("show");

clearInterval(timer);

}

if(e.target===receipt){

receipt.classList.remove("show");

}

}

/*==================================
RESET TIMER
==================================*/

function resetTimer(){

clearInterval(timer);

timeLeft=300;

const timerEl=document.getElementById("timer");

if(timerEl){

timerEl.innerHTML="05:00";

}

const paid=document.getElementById("paidBtn");

if(paid){

paid.disabled=false;

paid.innerHTML="✅ Saya Sudah Bayar";

}

}

/*==================================
SELESAI
==================================*/

console.log("🌿 Keboen Keyang siap digunakan!");