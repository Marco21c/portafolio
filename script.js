const menu = document.querySelector('#menu-icon')
const navList = document.querySelector('.navlist')

menu.onclick = () => {
    menu.classList.toggle('bx-x')
    navList.classList.toggle('open')
}

const sr = ScrollReveal({
    distance: '65px',
    duraction: 2000,
    delay: 450,
    reset: true
})

sr.reveal('.hero-text', {delay: 300,origin: 'top'})
sr.reveal('.hero-img', {delay: 450,origin: 'top'})
sr.reveal('.iconos', {delay: 200,origin: 'left'})
sr.reveal('.section2',{delay:200,origin:'left'})