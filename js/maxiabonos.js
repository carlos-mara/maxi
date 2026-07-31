document.addEventListener('DOMContentLoaded', function () {

  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    mirror: false
  });

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const successAlert = document.getElementById('formSuccess');
      if (successAlert) {
        successAlert.classList.remove('d-none');
        contactForm.reset();
        setTimeout(function () {
          successAlert.classList.add('d-none');
        }, 5000);
      }
    });
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const productItems = document.querySelectorAll('.product-item');
  if (filterButtons.length && productItems.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) {
          b.classList.remove('btn-primary');
          b.classList.add('btn-outline-primary');
        });
        this.classList.remove('btn-outline-primary');
        this.classList.add('btn-primary');

        var filter = this.getAttribute('data-filter');
        productItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });

    // Check for query parameter filter on page load
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    if (filterParam) {
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${filterParam}"]`);
      if (targetBtn) {
        targetBtn.click();
        // Smooth scroll to the filters container if it is on query parameter load
        const filterContainer = document.getElementById('filterButtons');
        if (filterContainer) {
          setTimeout(function() {
            filterContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 300);
        }
      }
    }
  }
});

function selectPresentation(el, presentation) {
  const cards = document.querySelectorAll('.presentation-card');
  cards.forEach(function (card) {
    card.classList.remove('active');
  });
  el.classList.add('active');
}

function incrementQty() {
  const input = document.getElementById('qtyInput');
  if (input) {
    var val = parseInt(input.value) || 1;
    if (val < 100) {
      input.value = val + 1;
    }
  }
}

function decrementQty() {
  const input = document.getElementById('qtyInput');
  if (input) {
    var val = parseInt(input.value) || 1;
    if (val > 1) {
      input.value = val - 1;
    }
  }
}
