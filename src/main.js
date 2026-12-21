
import './style.css'
import { homePage } from './pages/home.js'
import { productPage, products } from './pages/product.js'
import { cartPage } from './pages/cart.js'
import { adminPage } from './pages/admin.js'

let orders = []

function showPage(page) {
    const app = document.querySelector('#app')

    if (page === 'home') {
        app.innerHTML = homePage()
    } 
    else if (page === 'product') {
        app.innerHTML = productPage()
    } 
    else if (page === 'cart') {
        app.innerHTML = cartPage(orders)
    } 
    else if (page === 'admin') {
        app.innerHTML = adminPage(products)
    }
}

document.querySelector('#app').addEventListener('click', function(e) {
    const page = e.target.dataset.page

    if (page) {
        showPage(page)
    }

    const id = e.target.dataset.buy

    if (id !== undefined) {
        const product = products.find(p => p.id === Number(id))

        if (product) {
            orders.push(product)
            alert('เพิ่มสินค้าลงรายการสั่งซื้อแล้ว')
        }
    }
})

showPage('home')
