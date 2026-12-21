
export function adminPage(products) {
    return `
        <header>
            <h1>BeBe Care</h1>
            <p>หน้าจัดการร้านค้า</p>
        </header>

        <nav>
            <button data-page="home">หน้าแรก</button>
            <button data-page="product">สินค้า</button>
            <button data-page="cart">รายการสั่งซื้อ</button>
            <button data-page="admin">แอดมิน</button>
        </nav>

        <section>
            <h2>จัดการสินค้า</h2>

            ${products.map(p => `
                <p>${p.name} - ${p.price} บาท</p>
            `).join('')}
        </section>
    `
}
