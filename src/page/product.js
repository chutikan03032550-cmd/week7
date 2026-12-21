export function productPage() {
return `
<div style="background:pink;text-align:center;padding:20px">
<h1>สินค้า</h1>
<img src="https://placehold.co/150x120">
<p>กระเป๋า 159 บาท</p>
<button onclick="alert('ขอบคุณค่ะ')">ซื้อสินค้า</button>
<br>
<button data-page="home">หน้าแรก</button>
<button data-page="cart">ตะกร้า</button>
</div>
`}