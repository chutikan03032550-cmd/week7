
export function productPage() {
return `
<div style="background:pink;text-align:center;padding:20px">
<h1>สินค้า</h1>
<img src="https://placehold.co/150x120">
<p>กระเป๋าผ้า 159 บาท</p>
<button data-buy="กระเป๋าผ้า">ซื้อสินค้า</button>
<br><br>
<button data-page="home">หน้าแรก</button>
<button data-page="cart">รายการสั่งซื้อ</button>
<button data-page="admin">แอดมิน</button>
</div>`
}
