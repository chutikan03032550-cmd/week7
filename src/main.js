
import './style.css'
import { homePage } from './page/home.js'
import { productPage } from './page/product.js'
import { cartPage } from './page/cart.js'
import { adminPage } from './page/admin.js'

let app = document.querySelector('#app')
let cart = []

function showPage(page) {
    if (page == 'home') app.innerHTML = homePage()
    if (page == 'product') app.innerHTML = productPage()
    if (page == 'cart') app.innerHTML = cartPage(cart)
    if (page == 'admin') app.innerHTML = adminPage()
}

document.onclick = function(e) {
    if (e.target.dataset.page) showPage(e.target.dataset.page)
    if (e.target.dataset.buy) {
        cart.push(e.target.dataset.buy)
        alert('เพิ่มสินค้าแล้ว')
    }
    if (e.target.dataset.remove !== undefined) {
        cart.splice(e.target.dataset.remove, 1)
        showPage('cart')
    }
}

showPage('home')
