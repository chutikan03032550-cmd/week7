
export function homePage() {
    return `
        <header>
            <h1>BeBe Care</h1>
            <p>ร้านขายกระเป๋าน่ารัก ๆ</p>
        </header>

        <nav>
            <button data-page="home">หน้าแรก</button>
            <button data-page="product">สินค้า</button>
            <button data-page="cart">รายการสั่งซื้อ</button>
            <button data-page="admin">แอดมิน</button>
        </nav>

        <section class="welcome">
            <h2>ยินดีต้อนรับสู่ร้าน BeBe Care</h2>
            <p>เลือกกระเป๋าที่คุณชอบได้เลย</p>
            <button data-page="product">ดูสินค้า</button>
        </section>

        <footer>
            <p>BeBe Care © 2026</p>
        </footer>
    `
}
