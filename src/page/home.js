
export function homePage() {
    return `
        <h1 style="background:pink;padding:15px;">BeBe Bag</h1>

        <button data-page="home">หน้าแรก</button>
        <button data-page="product">สินค้า</button>
        <button data-page="cart">ตะกร้า</button>
        <button data-page="admin">แอดมิน</button>

        <h2>ยินดีต้อนรับ</h2>
        <p>ร้านขายกระเป๋าของเรา</p>
        <p>มีกระเป๋าสวย ๆ ให้เลือกซื้อ</p>

        <button data-page="product">เลือกซื้อสินค้า</button>
    `
}
