// >>> draw
function draw(ctx) { return (
(ctx) => {
  const container = ctx.html('div', 'product-reviews', { class: 'product-reviews' }, '');

  const form = ctx.html('form', 'review-form', { class: 'review-form', novalidate: true }, '');

  const starRating = ctx.html('div', 'star-rating', { class: 'star-rating', role: 'radiogroup', 'aria-label': 'Star rating' }, '');

  const reviewTextarea = ctx.html('textarea', 'review-textarea', { class: 'review-textarea', placeholder: 'Write your review...', rows: 4, maxlength: 1000 }, '');

  const submitBtn = ctx.html('button', 'submit-review-btn', { class: 'submit-review-btn', type: 'submit', disabled: true }, 'Submit Review');

  const reviewsList = ctx.html('div', 'reviews-list', { class: 'reviews-list' }, '');

  ctx.render('product-reviews');

  let productId = null;
  let reviews = [];
  let selectedRating = 0;

  function buildStars() {
    starRating.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement('button');
      star.className = 'star';
      star.setAttribute('aria-pressed', 'false');
      star.type = 'button';
      star.textContent = String.fromCharCode(0x2605);
      star.addEventListener('click', () => {
        selectedRating = i;
        updateStars();
        updateSubmitState();
      });
      starRating.appendChild(star);
    }
  }

  function updateStars() {
    const stars = starRating.querySelectorAll('.star');
    stars.forEach((star, idx) => {
      if (idx + 1 <= selectedRating) {
        star.setAttribute('aria-pressed', 'true');
        star.classList.add('selected');
      } else {
        star.setAttribute('aria-pressed', 'false');
        star.classList.remove('selected');
      }
    });
  }

  function updateSubmitState() {
    const text = reviewTextarea.value.trim();
    submitBtn.disabled = !(selectedRating > 0 && text.length > 0 && productId !== null);
  }

  reviewTextarea.addEventListener('input', updateSubmitState);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!productId) return;
    if (!selectedRating) return;
    const text = reviewTextarea.value.trim();
    if (!text) return;
    const review = {
      id: Date.now().toString(),
      productId,
      rating: selectedRating,
      text,
      date: new Date().toISOString(),
      customerName: 'Customer',
      photo: null
    };
    reviews.push(review);
    renderReviews();
    reviewTextarea.value = '';
    selectedRating = 0;
    updateStars();
    updateSubmitState();
  });

  function renderReviews() {
    reviewsList.innerHTML = '';
    if (reviews.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'reviews-empty';
      empty.textContent = 'No reviews yet. Be the first to review this product!';
      reviewsList.appendChild(empty);
      return;
    }
    reviews.forEach((review) => {
      const item = document.createElement('div');
      item.className = 'review-item';
      const header = document.createElement('div');
      header.className = 'review-header';
      header.textContent = `${review.customerName} • ${new Date(review.date).toLocaleDateString()}`;
      const stars = document.createElement('div');
      stars.className = 'review-stars';
      stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
      const body = document.createElement('div');
      body.className = 'review-body';
      body.textContent = review.text;
      item.appendChild(header);
      item.appendChild(stars);
      item.appendChild(body);
      reviewsList.appendChild(item);
    });
  }

  buildStars();
  updateSubmitState();

  ctx.expose('addReview', (review) => {
    if (!review || !review.productId) return false;
    if (!review.rating || review.rating < 1 || review.rating > 5) return false;
    if (!review.text || review.text.trim().length === 0) return false;
    const r = {
      id: review.id || Date.now().toString(),
      productId: review.productId,
      rating: review.rating,
      text: review.text.trim(),
      date: review.date || new Date().toISOString(),
      customerName: review.customerName || 'Customer',
      photo: review.photo || null
    };
    reviews.push(r);
    renderReviews();
    return true;
  }, 'Add a product review with rating, text, and optional metadata');

  ctx.expose('getReviews', () => {
    return reviews.slice();
  }, 'Get all reviews for the current product');

  ctx.expose('setProductId', (id) => {
    productId = id;
    reviews = reviews.filter(r => r.productId === id);
    renderReviews();
    updateSubmitState();
  }, 'Set the product ID and filter reviews to that product');
}
)(ctx); }
// <<< draw
