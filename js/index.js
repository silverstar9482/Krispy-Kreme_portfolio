$(document).ready(function () {
  /* 1. Header & Mobile Menu */
  var winW = $(window).width();
  function initHeader(w) {
    if (w < 1024) {
      $('header .h-bg > div').removeClass().addClass('mbg');
    } else {
      $('header .h-bg > div').removeClass().addClass('bg');
    }
  }
  initHeader(winW);

  $(document).on('click', '.m-menu', function () {
    $(this).toggleClass('active');
    $('.m-menu span').css({ backgroundColor: '#fff' });
    $('header .h-bg .mbg, .gnb, .lnb').stop().slideToggle();
  });

  $(document).on('click', 'header .gnb-menu', function () {
    if ($(window).width() < 1024) {
      $(this).find('.sub-menu').stop().slideToggle().parent().siblings().find('.sub-menu').slideUp();
    }
  });

  $('header .gnb').on({
    mouseover: function () {
      if ($(window).width() >= 1024) $('header .sub-menu, header .bg').stop().slideDown();
    },
    mouseout: function () {
      if ($(window).width() >= 1024) $('header .sub-menu, header .bg').stop().slideUp();
    },
  });

  $(window).resize(function () {
    initHeader($(window).width());
  });

  /* 2. Main Slide */
  $('main .page-btn li:first').css({ outline: '1px solid rgb(208, 17, 43)', backgroundColor: 'rgb(208, 17, 43)' });
  var moveBtn = 0;
  var intcall_side;

  function sideSlide(c) {
    $('.main-wrap').animate({ left: '-100%' }, 1000, function () {
      $(this).append($('.main-wrap li').first()).css({ left: 0 });
      moveBtn = 0;
    });
    var pager = $('.main-wrap li').eq(1).attr('data-seq');
    chgBtn(Number(pager));
  }

  function chgBtn(n) {
    $('main .page-btn li')
      .eq(n)
      .addClass('selB')
      .css({ outline: '1px solid rgb(208, 17, 43)', backgroundColor: 'rgb(208, 17, 43)' })
      .siblings()
      .removeClass('selB')
      .css({ outline: '0', backgroundColor: '#fff' });
  }

  function autoCallSide() {
    intcall_side = setInterval(function () {
      sideSlide(0);
    }, 3000);
  }
  autoCallSide();

  $('.main-wrap').hover(function () {
    clearInterval(intcall_side);
  }, autoCallSide);

  $('.main-pager span').click(function () {
    if (moveBtn === 1) return false;
    moveBtn = 1;
    var idx = $(this).index('.main-pager span');
    if (idx) {
      sideSlide(1);
    } else {
      var tg = $('.main-wrap');
      tg.prepend(tg.find('li').last())
        .css({ left: '-100%' })
        .animate({ left: 0 }, 1000, function () {
          moveBtn = 0;
        });
      chgBtn(Number(tg.find('li').eq(0).attr('data-seq')));
    }
  });

  /* 3. MENU */
  var currentPage = 0; // 페이지 변수를 클릭 함수 밖으로 뺌

  $('.category > li').click(function (e) {
    // li 내부의 a(상세페이지 이동) 클릭 시에는 슬라이드 로직 실행 안 함
    if ($(e.target).closest('.food-list').length > 0) return;

    e.preventDefault();
    $(this).addClass('on').siblings().removeClass('on');

    // 카테고리 변경 시 초기화
    currentPage = 0;
    $('.food-list').stop().css({ left: 0 });

    var foodNum = $(this).find('.food-wrap li').length;
    $(this)
      .find('.food-list')
      .css({ width: foodNum * 250 });
  });

  // 버튼 클릭 이벤트를 카테고리 클릭 밖으로 분리 (중복 등록 방지)
  $('.menu-pager .next')
    .off('click')
    .on('click', function (e) {
      e.preventDefault();
      var foodNum = $('.category li.on .food-wrap li').length;
      if (currentPage < foodNum - 5) {
        currentPage++;
        $('.category li.on .food-list')
          .stop()
          .animate({ left: -(currentPage * 251) }, 600);
      }
    });

  $('.menu-pager .prev')
    .off('click')
    .on('click', function (e) {
      e.preventDefault();
      if (currentPage > 0) {
        currentPage--;
        $('.category li.on .food-list')
          .stop()
          .animate({ left: -(currentPage * 251) }, 600);
      }
    });

  /* 4. HOTNOW & Thumnail Slide */
  // Blink
  setInterval(function () {
    $('.hotnow .hotOff').fadeToggle(250).fadeToggle(150);
  }, 1200);

  // 매장갯수 & 시간
  $('#listN').text($('.franchise-list ul li').length);
  function updateHNTime() {
    var today = new Date();
    var day = ['일', '월', '화', '수', '목', '금', '토'][today.getDay()];
    var hnTime =
      ('0' + (today.getMonth() + 1)).slice(-2) +
      '.' +
      ('0' + today.getDate()).slice(-2) +
      ' ' +
      day +
      ' ' +
      ('0' + today.getHours()).slice(-2) +
      ':' +
      ('0' + today.getMinutes()).slice(-2);
    $('#hotnowTime').html(hnTime);
  }
  updateHNTime();

  // 매장 리스트 썸네일 클릭 이동 막기
  $('.franchise-list').on('click', 'a.thum-img', function (e) {
    e.preventDefault();
  });

  // 썸네일 이미지 클릭 시 왼쪽 메인 화면 이미지 변경
  function getMainThumbImg() {
    return $('.thum-wrap .thum-slide li').eq(0).find('img');
  }

  /* 대표 정보 업데이트 */
  function syncHotnowMainBySlideLi($li) {
    var $img = $li.find('img');
    if (!$img.length) return;

    var newSrc = $img.attr('src');
    var newAlt = $img.attr('alt');
    var newHref = $li.data('href');

    /* 대표 이미지 변경 */
    getMainThumbImg().attr({
      src: newSrc,
      alt: newAlt,
    });

    /* 대표 텍스트 변경 */
    $('.thum-wrap .txt-wrap h4').text(newAlt);

    /* 이동 링크 저장 */
    $('.thum-wrap').data('href', newHref);
  }

  // HOTNOW 썸네일 클릭 → 대표 변경 및 타이머 리셋

  // 1. 썸네일 리스트(슬라이드 내부) 클릭 시
  $('.thum-slide').on('click', 'li', function (e) {
    e.preventDefault();

    // 타이머 초기화: 클릭한 순간 슬라이드가 즉시 넘어가는 것을 방지
    clearInterval(intcall_thum);

    // 대표 이미지 및 정보 업데이트
    syncHotnowMainBySlideLi($(this));

    // 타이머 재시작: 클릭한 시점부터 다시 3초 후에 슬라이드 시작
    autoThum();
  });

  // 2. 매장 리스트(하단 franchise-list) 클릭 시
  $('.franchise-list').on('click', '.thum-img', function (e) {
    e.preventDefault();

    // 타이머 초기화
    clearInterval(intcall_thum);

    const smallSrc = $(this).find('img').attr('src');
    const altText = $(this).find('img').attr('alt');
    const match = smallSrc.match(/_(\d+)\./);

    if (match) {
      const num = match[1];
      const bigSrc = 'image/03_hotnow/03_big_thumnail_' + num + '.jpg';

      // 대표 영역 이미지와 텍스트 교체
      $('.thum-wrap .thum-slide li').eq(0).find('img').attr({
        src: bigSrc,
        alt: altText,
      });
      $('.thum-wrap .txt-wrap h4').text(altText);
    }

    // 타이머 재시작
    autoThum();
  });
  /* ============================
   썸네일 슬라이드
============================ */

  var thumBtn = 0;
  var intcall_thum;

  function sideThumSlide() {
    var $slide = $('.thum-slide');

    $slide.animate({ left: '-100%' }, 1000, function () {
      $(this).append($slide.find('li').first()).css({ left: 0 });

      thumBtn = 0;

      var $currentLi = $slide.find('li').eq(0);

      syncHotnowMainBySlideLi($currentLi);
    });
  }

  function autoThum() {
    intcall_thum = setInterval(function () {
      sideThumSlide();
    }, 3000);
  }

  autoThum();

  $('.thum-slide').hover(function () {
    clearInterval(intcall_thum);
  }, autoThum);

  /* 화살표 버튼 */

  $('.thum-pager span')
    .off('click')
    .on('click', function () {
      if (thumBtn === 1) return false;

      // 화살표 클릭 시 즉시 자동 슬라이드 타이머를 중지
      clearInterval(intcall_thum);

      thumBtn = 1;
      var idx = $(this).index('.thum-pager span');

      if (idx) {
        // 다음 버튼 클릭 시
        sideThumSlide();
      } else {
        // 이전 버튼 클릭 시
        var tg = $('.thum-slide');
        tg.prepend(tg.find('li').last())
          .css({ left: '-100%' })
          .animate({ left: 0 }, 1000, function () {
            thumBtn = 0;
            // 맨 앞의 li 정보를 가져와서 대표 이미지 동기화
            var $currentLi = tg.find('li').eq(0);
            syncHotnowMainBySlideLi($currentLi);
          });
      }

      // 클릭 액션이 끝난 시점부터 다시 3초를 세도록 타이머 재시작
      autoThum();
    });

  /* 5. EVENT Slide */
  var prot = 0;
  function goSlide(bang) {
    if (prot === 1) return false;
    prot = 1;
    var etg = document.querySelector('.event-list');
    var etg2 = etg.querySelectorAll('.event-list li');

    if (bang === 0) {
      etg.insertBefore(etg2.item(etg2.length - 1), etg2.item(0));
    } else {
      etg.appendChild(etg2.item(0));
    }

    var newItems = etg.querySelectorAll('.event-list li');
    for (var i = 0; i < newItems.length; i++) {
      newItems[i].setAttribute('class', 'i' + (i + 1));
    }
    setTimeout(function () {
      prot = 0;
    }, 500);

    var evtpager = $('.event-list li').eq(1).attr('data-seq');
    evtchgBtn(Number(evtpager));
  }

  function evtchgBtn(n) {
    $('.event-pager .page-btn li')
      .eq(n)
      .addClass('selB')
      .find('a')
      .css({ backgroundColor: 'rgb(208, 17, 43)', outline: '1px solid rgb(208, 17, 43)' })
      .parent()
      .siblings()
      .removeClass('selB')
      .find('a')
      .css({ backgroundColor: '#ccc', outline: 0 });
  }

  $('article.event .prev').click(function (e) {
    e.preventDefault();
    goSlide(0);
  });
  $('article.event .next').click(function (e) {
    e.preventDefault();
    goSlide(1);
  });
});
