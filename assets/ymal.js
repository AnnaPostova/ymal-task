if (!customElements.get('ymal-section')) {
  customElements.define(
    'ymal-section',
    class YouMayAlsoLike extends HTMLElement {
      connectedCallback() {
        this.loadYMAL();
      }

      async loadYMAL() {
        const url = this.dataset.url;

        if (!url) return;

        try {
          const response = await fetch(url);

          if (!response.ok) return;

          const text = await response.text();

          const html = document.createElement('div');
          html.innerHTML = text;

          const content = html.querySelector('.js-ymal');

          if (!content) return;

          this.innerHTML = content.outerHTML;

          this.initSwiper();
        } catch (error) {
          console.error('Error YMAL loading:', error);
        }
      }

      initSwiper() {
        const swiperElement = this.querySelector('.js-ymal__swiper');

        if (!swiperElement || typeof Swiper === 'undefined') return;

        new Swiper(swiperElement, {
          slidesPerView: 1.5,
          spaceBetween: 18,
          loop: false,
          watchOverflow: true,
          grabCursor: true,
          simulateTouch: true,
          navigation: {
            nextEl: this.querySelector('.js-ymal__swiper-button-next'),
            prevEl: this.querySelector('.js-ymal__swiper-button-prev'),
          },
          breakpoints: {
            990: {
              slidesPerView: 4,
            },
          },
        });
      }
    },
  );
}
