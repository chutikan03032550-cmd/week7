
export function productPage(products) {
    return `
        <h1 style="background:pink;padding:15px;">BeBe Bag</h1>

        <button data-page="home">หน้าแรก</button>
        <button data-page="product">สินค้า</button>
        <button data-page="cart">ตะกร้า</button>
        <button data-page="admin">แอดมิน</button>

        <h2>สินค้าของเรา</h2>

        <div style="display:flex;flex-wrap:wrap;gap:15px;">
            ${products.map(p => `
                <div style="background:#ffe4ec;padding:10px;">
                    <img src="${p.image}" width="150">
                    <p>${p.name}</p>
                    <p>${p.price} บาท</p>
                    <button data-buy="${p.id}">สั่งซื้อ</button>
                </div>
            `).join('')}
        </div>
    `
}
