const modalW = () => {
    const modalBtn = document.querySelector('.more')
    const modal = document.querySelector('.modal')


    modalBtn.addEventListener('click' , () => {
        modal.classList.remove('hidden')
    })

    modal.addEventListener('click' , (event) =>{
        const target = event.target

        if(target.classList.contains('overlay') || target.classList.contains('modal__close')){
            modal.classList.add('hidden')
        }
    })
}
modalW()

///contains -JavaScript (у контексті classList) перевіряє, чи є у елемента конкретний CSS-клас.
///event — це об'єкт з усіма даними про клік.
///Найголовніше:
///event.target — показує, куди саме натиснули (на кнопку, фон чи текст).
///event.preventDefault() — зупиняє стандартну дію (наприклад, щоб посилання не перезавантажувало сторінку).

