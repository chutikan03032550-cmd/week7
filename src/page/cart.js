
export function cartPage() {
    return `
        <h1>BeBe Bag</h1>
        <p>รายการสั่งซื้อ</p>

        <nav>
            <button data-page="home">หน้าแรก</button>
            <button data-page="product">สินค้า</button>
            <button data-page="cart">รายการสั่งซื้อ</button>
            <button data-page="admin">แอดมิน</button>
        </nav>

        <h2>ตะกร้าสินค้าของฉัน</h2>

        <p>กระเป๋าผ้าสีชมพู</p>
        <p>ราคา 159 บาท</p>

        <h3>รวมทั้งหมด 159 บาท</h3>

        <button>ยืนยันการสั่งซื้อ</button>
    `
}
