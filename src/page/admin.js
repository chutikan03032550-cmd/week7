import './style.css'
import { homepage } from './pages/home.js'
import { profilepage } from './pages/profile.js'
function render() {
const path = window.location.pathname // ลิงก์จริง เช่น "/profile"
console.log(path)
if (path === '/') {
homepage()
} else if (path === '/profile') {
profilepage()
} else {
document.querySelector('#app').innerHTML = '<h1>ไม่พบหน้า</h1>'
}
}
render()