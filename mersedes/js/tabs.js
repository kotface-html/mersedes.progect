const tabs = () => {
const tabsHadlerElems = document.querySelectorAll('[data-tabs-handler]');
const tabsContentElems = document.querySelectorAll('[data-tabs-field]');

for (let btn of tabsHadlerElems) {
    btn.addEventListener('click', () => {
        // 1. Видаляємо клас активності у всіх кнопок
        tabsHadlerElems.forEach(item => item.classList.remove('design-list__item_active'));
        // 2. Додаємо активний клас натиснутій кнопці
        btn.classList.add('design-list__item_active');

        // 3. Перемикаємо контент
        tabsContentElems.forEach(cont => {
            // Виправлено: tabsHandler замість tabsHadler
            if (cont.dataset.tabsField === btn.dataset.tabsHandler) {
                cont.classList.remove('hidden');
            } else {
                cont.classList.add('hidden');
            }
        });
    });
}}

tabs()
