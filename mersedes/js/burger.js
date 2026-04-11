const burger = () =>{
    const burgerMenu = document.querySelector('.humburger-menu')
    const menuElem = document.querySelector('.menu')
///header-main
///menu
    const toggleMenu = () =>{
        menuElem.classList.toggle('menu-active')
        burgerMenu.classList.toggle('humburger-menu-active')
    }
    burgerMenu.addEventListener('click' , () => {
        toggleMenu()
    })
}
burger()

///toggle- jesli elemnts est on ego udalit a esli netu to dobawit 