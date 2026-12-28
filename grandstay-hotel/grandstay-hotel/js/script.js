// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Hotel search: sends the visitor to the hotel listing with selected dates/guests.
const searchForm = document.querySelector('#hotelSearch');
if (searchForm) {
  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(searchForm);
    const params = new URLSearchParams(data);
    window.location.href = `hotels.html?${params.toString()}`;
  });
}

// Hotel category filters
const filterButtons = document.querySelectorAll('.filter-btn');
const hotelCards = document.querySelectorAll('[data-category]');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  hotelCards.forEach(card => card.style.display = filter === 'all' || card.dataset.category === filter ? '' : 'none');
}));

// Demo booking/contact forms. This front-end demo does not store or send information.
 document.querySelectorAll('[data-demo-form]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const message = form.querySelector('.success-message');
    if (message) message.style.display = 'block';
    form.reset();
  });
});

// Prefill booking dates and guest count from the hotel search query.
const bookingForm = document.querySelector('#bookingForm');
if (bookingForm) {
  const params = new URLSearchParams(window.location.search);
  ['checkin','checkout','guests'].forEach(key => {
    const field = bookingForm.elements.namedItem(key);
    if (field && params.get(key)) field.value = params.get(key);
  });
  const hotel = params.get('hotel');
  const hotelField = bookingForm.elements.namedItem('hotel');
  if (hotelField && hotel) hotelField.value = hotel;
}
