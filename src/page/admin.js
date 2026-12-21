
export function adminPage() {
return `
<div style="background:pink;text-align:center;padding:20px">
<h1>หน้าแอดมิน</h1>
<p>จัดการสินค้า</p>
<input placeholder="ชื่อสินค้า">
<br><br>
<input placeholder="ราคา">
<br><br>
<button>เพิ่มสินค้า</button>
<br><br>
<button data-page="home">หน้าแรก</button>
<button data-page="product">สินค้า</button>
<button data-page="cart">รายการสั่งซื้อ</button>
</div>`
}
