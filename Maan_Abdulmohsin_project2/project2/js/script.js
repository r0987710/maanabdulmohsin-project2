

document.addEventListener('DOMContentLoaded', function() {


  (function setActiveLink(){
    const path = location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.navbar-nav .nav-link');
    links.forEach(a => {


      const href = a.getAttribute('href') ? a.getAttribute('href').split('/').pop() : '';
      if(href === path) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  })();



  (function bootstrapValidation(){
    const forms = document.querySelectorAll('.needs-validation');
    Array.prototype.slice.call(forms).forEach(function(form) {
      form.addEventListener('submit', function(event) {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add('was-validated');
      }, false);
    });
  })();
});
