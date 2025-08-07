const menu = document.querySelector(".menu");
const menu_line = document.querySelector('nav ul');

menu.addEventListener('click',() =>{
    menu_line.classList.toggle('showitem');
})

