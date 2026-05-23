// =============================================
//  FAQ ACCORDION
// =============================================

function toggleFaq(btn) {
  var item = btn.parentElement;
  item.classList.toggle('open');
}


// =============================================
//  NAVBAR — cambio de opacidad al hacer scroll
// =============================================

window.addEventListener('scroll', function () {
  var nav = document.querySelector('nav');
  if (!nav) return;
  nav.style.background = window.scrollY > 50
    ? 'rgba(10,10,10,0.98)'
    : 'rgba(10,10,10,0.92)';
});


// reseñas esto es para que lo detecte 

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {
  console.log(
    "reviewForm detectado. El envío es manejado por reviews-publicas.js"
  );
}