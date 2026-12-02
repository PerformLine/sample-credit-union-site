document.querySelectorAll('[aria-controls]').forEach((button) => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = open;
  });
});
const offer = document.getElementById('offer');
if (offer) {
  setTimeout(() => { offer.hidden = false; }, 400);
  offer.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => offer.remove()));
}
