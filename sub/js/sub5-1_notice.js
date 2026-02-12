$(document).ready(function () {
  //top-banner location내려오기
  $('.location > li > a').click(function (e) {
    e.preventDefault();
  });

  $('.location > li').on({
    mouseover: function () {
      $(this).find('.sub-location').stop().slideDown();
    },
    mouseout: function () {
      $(this).find('.sub-location').stop().slideUp();
    },
  });

  // 리스트 클릭 시 상단 이동 막기
  $('.notice .list').on('click', 'a', function (e) {
    e.preventDefault();
  });

  // 검색 버튼 막기
  $('form[name="search-frm"]').on('submit', function (e) {
    e.preventDefault();
  });

  /* 더보기버튼 */

  $('.notice .list li').slice(0, 5).show();
  //slice(start, end) : 시작인덱스부터 종료 인덱스 이전까지
  //slice(0,4) : 인덱스 0부터 4번 이전까지 >> 0,1,2,3

  $('.notice .more-btn a').on('click', function (evt) {
    evt.preventDefault();

    //2) 숨겨진 상품이 없을 때, More 버튼 숨기기!
    $('.notice .list li:hidden').slice(0, 5).fadeIn();

    if ($('.notice .list li:hidden').length === 0) {
      $('.notice .more-btn a').fadeOut();
    }

    //스크롤 애니메이션
    $('html, body').animate(
      {
        scrollTop: $(this).offset().top,
      },
      1000,
    );
  }); //click()
});
