$(document).ready(function () {

    //top-banner location내려오기
    $('.location > li > a').click(function(e){
        e.preventDefault();
    });

    $('.location > li').on({
        mouseover : function(){
            $(this).find('.sub-location').stop().slideDown();
        },
        mouseout : function(){
            $(this).find('.sub-location').stop().slideUp();
        }
    });

    /* $('.location > li').on({
        click: function () {
            $(this).find('.sub-location').slideToggle();
        }
    }); */


    //list .heart-btn 하트누르면 빨간색
    $('.heart-btn a').on({
        click: function () {
            $(this).css({ 'background-color': 'rgb(208, 17, 43)' });
        }
    });


/////////////////////////////////////////////////////////////////////////////

    /* 더보기버튼 */

    $('.list li').slice(0, 8).show();
    //slice(start, end) : 시작인덱스부터 종료 인덱스 이전까지
    //slice(0,4) : 인덱스 0부터 4번 이전까지 >> 0,1,2,3

    $('.more-btn a').on('click', function (evt) {
        evt.preventDefault();


        //1) 숨겨진 상품이 없을 때, alert으로 안내창 띄우기!
        /* var hBox = $('.box:hidden').length;
            console.log(hBox);

            if (hBox === 0) {
                alert('마지막 상품입니다!');
                return false;
            } 
            
        $('.box:hidden').slice(0, 4).slideDown(); */

        //2) 숨겨진 상품이 없을 때, More 버튼 숨기기!
        $('.list li:hidden').slice(0, 4).fadeIn();

        if ($('.list li:hidden').length === 0) {
            $('.more-btn a').fadeOut();
        }

        //스크롤 애니메이션
        /* $('html, body').animate({
            scrollTop: $(this).offset().top
        }, 1100); */



    }); //click()


});


