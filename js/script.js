// Скрипты сайта: мобильное меню, фильтр, форма и кнопка «Наверх».
document.addEventListener('DOMContentLoaded', function () {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('is-open');
      burger.classList.toggle('is-active');
      burger.setAttribute('aria-expanded', nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { nav.classList.remove('is-open'); burger.classList.remove('is-active'); burger.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Фильтр и сортировка карточек меню без перезагрузки страницы.
  const filterButtons = document.querySelectorAll('.menu-filter');
  const menuGrid = document.getElementById('menuGrid');
  const menuSort = document.getElementById('menuSort');

  if (menuGrid) {
    const menuCards = Array.from(menuGrid.querySelectorAll('.menu-card[data-category]'));
    let currentCategory = 'all';

    function updateMenu() {
      const sortType = menuSort ? menuSort.value : 'default';
      const sortedCards = menuCards.slice();

      if (sortType === 'price-asc' || sortType === 'price-desc') {
        sortedCards.sort(function (a, b) {
          const priceA = Number(a.querySelector('.menu-card__price').textContent.replace(/[^0-9]/g, ''));
          const priceB = Number(b.querySelector('.menu-card__price').textContent.replace(/[^0-9]/g, ''));
          return sortType === 'price-asc' ? priceA - priceB : priceB - priceA;
        });
      } else if (sortType === 'name') {
        sortedCards.sort(function (a, b) {
          const nameA = a.querySelector('.menu-card__title').textContent;
          const nameB = b.querySelector('.menu-card__title').textContent;
          return nameA.localeCompare(nameB, 'ru');
        });
      }

      sortedCards.forEach(function (card) {
        menuGrid.appendChild(card);
        card.hidden = currentCategory !== 'all' && card.dataset.category !== currentCategory;
      });
    }

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        currentCategory = button.dataset.filter;
        filterButtons.forEach(function (item) { item.classList.remove('is-active'); });
        button.classList.add('is-active');
        updateMenu();
      });
    });

    if (menuSort) menuSort.addEventListener('change', updateMenu);
  }

  // Ограничиваем дату бронирования сегодняшним днём и 30 днями вперёд.
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const lastDay = new Date(today); lastDay.setDate(lastDay.getDate() + 30);
    const maxDate = new Date(lastDay.getTime() - lastDay.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = localDate; dateInput.max = maxDate;
  }

  // Простая проверка формы. Данные никуда не отправляются.
  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = document.getElementById('guestName');
      const phone = document.getElementById('phone');
      const date = document.getElementById('bookingDate');
      const time = document.getElementById('bookingTime');
      const guests = document.getElementById('guests');
      const comment = document.getElementById('comment');
      const message = document.getElementById('formMessage');
      let valid = true;
      document.querySelectorAll('.form-field').forEach(function (field) { field.classList.remove('has-error'); field.querySelector('.field-error').textContent = ''; });
      function error(input, text) { const field = input.closest('.form-field'); field.classList.add('has-error'); field.querySelector('.field-error').textContent = text; valid = false; }
      const cleanName = name.value.trim();
      if (!/^[A-Za-zА-Яа-яЁё\s-]{2,40}$/.test(cleanName)) error(name, 'Введите имя (от 2 до 40 букв).');
      if (!/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phone.value.trim())) error(phone, 'Формат: +7 (XXX) XXX-XX-XX.');
      if (!date.value || date.value < date.min || date.value > date.max) error(date, 'Выберите дату в ближайшие 30 дней.');
      if (!time.value || time.value < '09:00' || time.value > '21:00') error(time, 'Время должно быть с 09:00 до 21:00.');
      if (!guests.value || Number(guests.value) < 1 || Number(guests.value) > 8) error(guests, 'Выберите от 1 до 8 гостей.');
      if (comment.value.length > 200) error(comment, 'Не более 200 символов.');
      if (!valid) { message.textContent = 'Пожалуйста, исправьте ошибки в форме.'; message.className = 'form-message form-message--error'; return; }
      const parts = date.value.split('-');
      const niceDate = parts[2] + '.' + parts[1] + '.' + parts[0];
      message.textContent = 'Спасибо, ' + cleanName + '! Ждём вас ' + niceDate + ' в ' + time.value + '.';
      message.className = 'form-message form-message--success';
      form.reset();
    });
  }

  // Кнопка плавного возврата к началу страницы.
  const toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () { toTop.classList.toggle('visible', window.scrollY > 300); });
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
});
