const scroll = () =>{
const linksHeader = document.querySelectorAll('.menu-list__link')
const mainScroll = document.querySelectorAll('.main__scroll')
const newAray = [...linksHeader , ...mainScroll]
 
newAray.forEach(link => {
    link.addEventListener('click' , (event) => {
        event.preventDefault()

        const ID = event.target.getAttribute('href').substr(1)

        document.getElementById(ID).scrollIntoView({
            behavior: 'smooth',
            block:'start'
        })
    })
})
}

scroll()


///.substr(1)- otrezat perwyj element 
///getAttribute - najti otribut 
///preventDefault() - prerwat ispolnenie 
///const ID = event.target.getAttribute('href').substr(1) - nachodim nuzny element pri pomosi href
///console.log(document.getElementById(ID)) - nachodim nuznyj nam element po id 