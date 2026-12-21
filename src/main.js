
import './style.css'

import { homePage } from './pages/home.js'
import { productPage } from './pages/product.js'
import { cartPage } from './pages/cart.js'
import { adminPage } from './pages/admin.js'

let app = document.querySelector('#app')

function showPage(page) {
    if (page == 'home') {
        app.innerHTML = homePage()
    }
    else if (page == 'product') {
        app.innerHTML = productPage()
    }
    else if (page == 'cart') {
        app.innerHTML = cartPage()
    }
    else if (page == 'admin') {
        app.innerHTML = adminPage()
    }
}

document.addEventListener('click', function(e) {
    if (e.target.dataset.page) {
        showPage(e.target.dataset.page)
    }
})

showPage('home')
