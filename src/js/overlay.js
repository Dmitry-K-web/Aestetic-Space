const overlay = document.getElementById('Overlay');
const form = overlay.querySelector('.overlay__body');

// Закрытие по клику на фон
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.close();
});

// Блокировка скролла
function lockScroll() {
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = scrollBarWidth + 'px';
}

function unlockScroll() {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
}

// Разблокировка при закрытии диалога
overlay.addEventListener('close', unlockScroll);

// Открытие диалога
function openOverlay() {
    overlay.showModal();
    lockScroll();
}

// Навешиваем на все кнопки с классом order-button
document.querySelectorAll('.order-button').forEach((btn) => {
    btn.addEventListener('click', openOverlay);
});

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000); // исчезнет через 3 секунды
}

form.addEventListener('submit', (e) => {
    e.preventDefault(); // отменяем стандартную отправку

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Здесь пока просто выводим данные в консоль
    console.log('Отправленные данные:', data);


    // Закрыть диалог
    overlay.close();
    form.reset();

    // Показать уведомление
    showToast('Спасибо! Ваша заявка отправлена.');
});