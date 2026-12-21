
export function homepage() {
document.querySelector('#app').innerHTML = `
<h1 class="text-3xl font-bold">BeBe Care</h1>
<p class="mt-2 text-slate-600">ยินดีต้อนรับสู่ร้านขายกระเป๋า</p>

<a href="#" data-page="product"
class="mt-6 inline-block rounded-lg
bg-sky-700 px-6 py-3 text-white">
ดูสินค้า
</a>
`
}
