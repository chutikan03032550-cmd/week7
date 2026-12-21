
export function adminPage(products) {
    return `
        <h1 style="background:pink;padding:15px;">BeBe Bag</h1>

        <button data-page="home">หน้าแรก</button>
        <button data-page="product">สินค้า</button>
        <button data-page="cart">ตะกร้า</button>
        <button data-page="admin">แอดมิน</button>

        <h2>Admin</h2>

        <p>ชื่อสินค้า</p>
        <input id="name" type="text">

        <p>ราคา</p>
        <input id="price" type="number">

        <br><br>
        <button data-add="yes">เพิ่มสินค้า</button>

        <h3>รายการสินค้า</h3>

        ${products.map(p => `
            <p>${p.name} - ${p.price} บาท</p>
        `).join('')}
    `
}
