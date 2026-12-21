
export function cartPage(orders) {
    let total = 0

    const list = orders.map(item => {
        total += item.price

        return `
            <li>
                ${item.name} ราคา ${item.price} บาท
            </li>
        `
    }).join('')

    return `
        <header>
            <h1>BeBe Care</h1>
            <p>รายการสั่งซื้อ</p>
        </header>

        <nav>
            <button data-page="home">หน้าแรก</button>
            <button data-page="product">สินค้า</button>
            <button data-page="cart">รายการสั่งซื้อ</button>
            <button data-page="admin">แอดมิน</button>
        </nav>

        <section>
            <h2>รายการสินค้าที่เลือก</h2>

            <ul class="order-list">
                ${list || '<li>ยังไม่มีรายการสั่งซื้อ</li>'}
            </ul>

            <h3>รวมทั้งหมด ${total} บาท</h3>
        </section>
    `
}
