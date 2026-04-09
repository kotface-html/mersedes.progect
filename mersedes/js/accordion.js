const lists = document.querySelectorAll('.feature-sub')
const btns = document.querySelectorAll('.feature__link')

btns.forEach((btnItem , index) => {
    btnItem.addEventListener('click' , () => {
        if(btnItem.classList == ('feature__link feature__link_active')){
            btns.forEach((btnItem) => {
            btnItem.classList.remove('feature__link_active')

             lists[index].classList.remove('hidden')
        })
        }else{
            btnItem.classList.add('feature__link_active')
             lists.forEach((listItem) => {
            listItem.classList.add('hidden')
        })
        }

    })
})