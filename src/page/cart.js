
export function cartPage(cart) {
return `
<div style="background:pink;text-align:center;padding:20px">
<h1>รายการสั่งซื้อ</h1>
${cart.map((item,i) => `<p>${item} <button data-remove="${i}">ลบ</button></p>`).join('')}
<p>ทั้งหมด ${cart.length} ชิ้น</p>
<button data-page="home">หน้าแรก</button>
<button data-page="product">สินค้า</button>
<button data-page="admin">แอดมิน</button>
</div>`
}
