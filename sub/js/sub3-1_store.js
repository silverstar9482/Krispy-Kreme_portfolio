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

  // 검색 버튼 막기
  $('form[name="fcsearch-frm"]').on('submit', function (e) {
    e.preventDefault();
  });
});
