export const products = [
    {
        id: 1,
        name: 'กระเป๋าผ้าสีชมพู',
        price: 159
    },
    {
        id: 2,
        name: 'กระเป๋าสะพายข้าง',
        price: 199
    },
    {
        id: 3,
        name: 'กระเป๋าสีดำ',
        price: 259
    },
    {
        id: 4,
        name: 'กระเป๋ามินิ',
        price: 189
    }
]

export function productPage() {
    return `
        <h1>BeBe Bag</h1>
        <p>ร้านขายกระเป๋า</p>

        <button>หน้าแรก</button>
        <button>สินค้า</button>
        <button>ตะกร้าสินค้า</button>

        <h2>สินค้าของเรา</h2>

        ${products.map(p => `
            <div>
                <h3>${p.name}</h3>
                <p>ราคา ${p.price} บาท</p>
                <button>สั่งซื้อ</button>
            </div>
        `).join('')}
    `
}