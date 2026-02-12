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



    $('.list a').click(function(e){
        e.preventDefault();

        alert('종료된 이벤트입니다.');

    });




});







