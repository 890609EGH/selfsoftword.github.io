/* ==========================================================================
   Deep Ocean Blue - Personal Brand Portfolio JavaScript
   Frameworks: jQuery 3.7 & Bootstrap 5
   ========================================================================== */

$(document).ready(function () {
  // ------------------------------------------------------------------------
  // 1. Paint Brush Intro & Live Timer (刷漆簡短小動畫 & 在線時間)
  // ------------------------------------------------------------------------
  function updateLiveTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const timeStr = now.toLocaleTimeString('zh-TW', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    $('#live-timestamp').text(`${dateStr} | ${timeStr}`);
  }

  updateLiveTime();
  setInterval(updateLiveTime, 1000);

  // Intro dismissal after paint sweep animation
  setTimeout(function () {
    $('#paintbrush-intro').addClass('hidden');
    setTimeout(function() {
      $('#paintbrush-intro').remove();
    }, 800);
  }, 2200);

  // ------------------------------------------------------------------------
  // 2. Navbar Scroll Dynamic Effect
  // ------------------------------------------------------------------------
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('#main-header').addClass('scrolled');
    } else {
      $('#main-header').removeClass('scrolled');
    }
  });

  // Offcanvas Link Click -> Smooth Scroll & Auto Close
  $('.offcanvas-nav-link').on('click', function (e) {
    const target = $(this).attr('href');
    if (target && target.startsWith('#')) {
      e.preventDefault();
      $('.offcanvas-nav-link').removeClass('active');
      $(this).addClass('active');
      
      const offcanvasEl = document.getElementById('offcanvasNav');
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
      if (bsOffcanvas) {
        bsOffcanvas.hide();
      }

      $('html, body').animate({
        scrollTop: $(target).offset().top - 70
      }, 600);
    }
  });

  // ------------------------------------------------------------------------
  // 3. Reservation Slot Selector Logic
  // ------------------------------------------------------------------------
  let selectedSlot = '14:00 - 15:00';

  $('.slot-btn').on('click', function () {
    $('.slot-btn').removeClass('active');
    $(this).addClass('active');
    selectedSlot = $(this).data('time');
  });

  $('#btn-confirm-booking').on('click', function () {
    const selectedDate = $('#booking-date').val() || '今天';
    $('#modal-selected-time').text(`${selectedDate} ${selectedSlot}`);
    const bookingModal = new bootstrap.Modal(document.getElementById('bookingModal'));
    bookingModal.show();
  });

  // ------------------------------------------------------------------------
  // 4. Portfolio Data & Interactive Lightbox Modal
  // ------------------------------------------------------------------------
  const portfolioItems = [
    // Series 1: 1-1 to 1-7 (繪本作品)
    { id: '1-1', series: 'series1', category: '繪本作品', title: '風吹過的繪本敘事 1-1', desc: '手繪繪本創作成品。運用柔和漸層與線條語彙，講述風與森林之間的童話故事。', img: 'Portfolio/1-1.png' },
    { id: '1-2', series: 'series1', category: '繪本作品', title: '星光微光繪本 1-2', desc: '繪本系列第二章。描繪暗夜中的星辰變化，引導讀者探索夢境與視覺流動。', img: 'Portfolio/1-2.png' },
    { id: '1-3', series: 'series1', category: '繪本作品', title: '海洋沉思錄 1-3', desc: '繪本作品系列。深海藍調與層次質感的結合，體現沉靜而綿延的生命力。', img: 'Portfolio/1-3.png' },
    { id: '1-4', series: 'series1', category: '繪本作品', title: '光影幾何語彙 1-4', desc: '探索極簡點線面構成之繪本視覺，賦予故事角色獨特生命視覺符號。', img: 'Portfolio/1-4.png' },
    { id: '1-5', series: 'series1', category: '繪本作品', title: '大地之聲繪本 1-5', desc: '繪本章節五。大面積自然色彩運用，渲染出對土地與記憶的深層致敬。', img: 'Portfolio/1-5.png' },
    { id: '1-6', series: 'series1', category: '繪本作品', title: '靜謐角落 1-6', desc: '繪本作品細節描繪，捕捉日常生活中微小而美好的瞬息光彩。', img: 'Portfolio/1-6.png' },
    { id: '1-7', series: 'series1', category: '繪本作品', title: '夢境終曲 1-7', desc: '繪本系列結尾作品。結合水彩質感與數位塗鴉，為整個繪本篇章劃下溫暖句點。', img: 'Portfolio/1-7.png' },

    // Series 2: 2-1 to 2-8 (畫作作品)
    { id: '2-1', series: 'series2', category: '畫作作品', title: '藍調抽象構圖 2-1', desc: '畫作系列首部曲。以深海藍 (#231D64) 為基底，表現情緒流動與抽象視覺構成。', img: 'Portfolio/2-1.png' },
    { id: '2-2', series: 'series2', category: '畫作作品', title: '肌理與記憶 2-2', desc: '畫作作品二。重層疊色與複合媒材運用，呈現視覺與觸覺雙重衝擊。', img: 'Portfolio/2-2.png' },
    { id: '2-3', series: 'series2', category: '畫作作品', title: '極光脈動 2-3', desc: '大型油畫創作。亮色線條穿透暗藍夜空，演繹強烈的生命躍動感。', img: 'Portfolio/2-3.png' },
    { id: '2-4', series: 'series2', category: '畫作作品', title: '時間的痕跡 2-4', desc: '畫作作品四。結合壓克力與墨彩，探討時間在空間中留下的維度轉移。', img: 'Portfolio/2-4.png' },
    { id: '2-5', series: 'series2', category: '畫作作品', title: '深海迴響 2-5', desc: '系列經典畫作。層次豐富的藍綠色調交織，帶領觀者感受沉浸式視覺氛圍。', img: 'Portfolio/2-5.png' },
    { id: '2-6', series: 'series2', category: '畫作作品', title: '無聲對話 2-6', desc: '極簡主義抽象畫作。留白與深濃顏料對比，創造平靜且具張力的空間感。', img: 'Portfolio/2-6.png' },
    { id: '2-7', series: 'series2', category: '畫作作品', title: '晨曦浮光 2-7', desc: '畫作作品七。運用溫暖光暈點亮深色畫布，展現希望與重生主題。', img: 'Portfolio/2-7.png' },
    { id: '2-8', series: 'series2', category: '畫作作品', title: '圓融境界 2-8', desc: '畫作系列八。圓形視覺元素與有機線條交織，達到內在和諧之視覺平衡。', img: 'Portfolio/2-8.png' },

    // Series 3: 3-1 (攝影作品)
    { id: '3-1', series: 'series3', category: '攝影作品', title: '都市微光攝影 3-1', desc: '攝影作品系列。透過鏡頭捕捉城市建築在夜晚下的幾何光影與孤獨美感。', img: 'Portfolio/3-1.png' }
  ];

  let currentGalleryIndex = 0;
  let filteredItems = [...portfolioItems];

  // Render Portfolio Grid
  function renderPortfolioGrid(items) {
    const $grid = $('#portfolio-grid');
    $grid.empty();

    items.forEach((item, index) => {
      const cardHtml = `
        <div class="portfolio-card" data-index="${index}">
          <div class="card-img-wrapper">
            <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.src='icon/frame13.png'">
            <div class="card-overlay">
              <span class="btn btn-sm btn-outline-light rounded-pill"><i class="bi bi-zoom-in me-1"></i> 查看作品</span>
            </div>
          </div>
          <div class="card-info">
            <span class="card-category-badge">${item.category}</span>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-subtitle text-truncate">${item.desc}</p>
          </div>
        </div>
      `;
      $grid.append(cardHtml);
    });
  }

  renderPortfolioGrid(portfolioItems);

  // Filter Buttons Handler
  $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    const filter = $(this).data('filter');
    if (filter === 'all') {
      filteredItems = [...portfolioItems];
    } else {
      filteredItems = portfolioItems.filter(item => item.series === filter);
    }
    renderPortfolioGrid(filteredItems);
  });

  // Open Lightbox Modal on Card Click
  $(document).on('click', '.portfolio-card', function () {
    currentGalleryIndex = $(this).data('index');
    showLightbox(currentGalleryIndex);
  });

  function showLightbox(index) {
    if (index < 0 || index >= filteredItems.length) return;
    const item = filteredItems[index];

    $('#lightbox-img').attr('src', item.img);
    $('#lightbox-badge').text(item.category);
    $('#lightbox-title').text(item.title);
    $('#lightbox-desc').text(item.desc);
    $('#lightbox-count').text(`${index + 1} / ${filteredItems.length}`);

    const lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
    lightboxModal.show();
  }

  // Lightbox Navigation
  $('#btn-prev-art').on('click', function () {
    if (currentGalleryIndex > 0) {
      currentGalleryIndex--;
      showLightbox(currentGalleryIndex);
    }
  });

  $('#btn-next-art').on('click', function () {
    if (currentGalleryIndex < filteredItems.length - 1) {
      currentGalleryIndex++;
      showLightbox(currentGalleryIndex);
    }
  });

  // Keyboard navigation for lightbox
  $(document).on('keydown', function (e) {
    if ($('#lightboxModal').hasClass('show')) {
      if (e.key === 'ArrowLeft') {
        $('#btn-prev-art').click();
      } else if (e.key === 'ArrowRight') {
        $('#btn-next-art').click();
      }
    }
  });
});
