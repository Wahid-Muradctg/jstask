let menuBtn = document.querySelector('.menu-btn');
let menu = document.querySelector('.menu');
let closeBtn = document.querySelector('.close-btn');

menuBtn.addEventListener('click', () => {
    menu.classList.add('active')

})
closeBtn.addEventListener('click', () => {
    menu.classList.remove('active')
})
menu.addEventListener('click', (e) => {
    if (e.target === menu) {
        menu.classList.remove('active')
    }
})

let body = document.querySelector('body');
let heading = document.querySelector('h1');
let modeBtn = document.querySelector('.mode-btn')
modeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
        heading.innerHTML = 'Dark Mode'
    } else {
        heading.innerHTML = 'Light Mode'
    }
})
let pasInput = document.querySelector('.pas-input')
let pasBtn = document.querySelector('.pas-btn')
pasBtn.addEventListener('click', (e) => {
    e.preventDefault
    if (pasInput.type == 'password') {
        pasInput.type = 'text'
        pasBtn.innerHTML = '<iconify-icon icon="basil:eye-closed-solid"></iconify-icon>'
    } else {
        pasInput.type = 'password'
        pasBtn.innerHTML = '<iconify-icon icon="tabler:eye"></iconify-icon>'
    }
})