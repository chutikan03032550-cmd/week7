
export function cartPage(cart) {
    let total = 0

    cart.forEach(p => {
        total += p.price
    })

    return `
        <h1 style="background:pink;padding:15px;">BeBe Bag</h1>

        <button data-page="home">หน้าแรก</button>
        <button data-page="product">สินค้า</button>
        <button data-page="cart">ตะกร้า</button>
        <button data-page="admin">แอดมิน</button>

        <h2>ตะกร้าสินค้า</h2>

        ${cart.map((p, i) => `
            <div style="background:#ffe4ec;padding:10px;margin:10px;">
                <p>${p.name}</p>
                <p>${p.price} บาท</p>
                <button data-remove="${i}">ลบ</button>
            </div>
        `).join('')}

        <h3>รวม ${total} บาท</h3>
    `
}
