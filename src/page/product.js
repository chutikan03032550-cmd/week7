
export const products = [
    {
        id: 1,
        name: 'กระเป๋าผ้าสะพาย',
        price: 159,
        image: 'https://placehold.co/300x200/fce4ec/555?text=Tote+Bag'
    },
    {
        id: 2,
        name: 'กระเป๋าสะพายข้าง',
        price: 199,
        image: 'https://placehold.co/300x200/fce4ec/555?text=Pink+Bag'
    },
    {
        id: 3,
        name: 'กระเป๋าสีดำ',
        price: 259,
        image: 'https://placehold.co/300x200/fce4ec/555?text=Black+Bag'
    },
    {
        id: 4,
        name: 'กระเป๋ามินิ',
        price: 189,
        image: 'https://placehold.co/300x200/fce4ec/555?text=Mini+Bag'
    }
]

export function productPage() {
    return `
        <header>
            <h1>BeBe Care</h1>
            <p>สินค้าของเรา</p>
        </header>

        <nav>
            <button data-page="home">หน้าแรก</button>
            <button data-page="product">สินค้า</button>
            <button data-page="cart">รายการสั่งซื้อ</button>
            <button data-page="admin">แอดมิน</button>
        </nav>

        <h2 class="title">สินค้าทั้งหมด</h2>

        <div class="products">
            ${products.map(p => `
                <div class="item">
                    <img src="${p.image}" alt="${p.name}">
                    <h3>${p.name}</h3>
                    <p>ราคา ${p.price} บาท</p>
                    <button data-buy="${p.id}">สั่งซื้อ</button>
                </div>
            `).join('')}
        </div>
    `
}
