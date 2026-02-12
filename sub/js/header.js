$(document).ready(function () {

    /* header sub-menu 모바일 버전 */
    var winW = $(window).width();
    //console.log('처음로드됐을 때 창너비: ' + winW);

    if (winW < 1024) {
        $('header .h-bg > div').removeClass().addClass('mbg');

        //.m-menu
        $('.m-menu').click(function (e) {
            e.preventDefault();

            $(this).toggleClass('active');
            $('.m-menu span').css({
                backgroundColor: '#fff'
            });
            $('header .h-bg .mbg, .gnb, .lnb').stop().slideDown();
            $('.m-menu').click(function () {
                $('header .h-bg .mbg, .gnb').stop().slideUp();
                $('.lnb').stop().hide();
                $('.m-menu span').css({
                    backgroundColor: 'rgba(0, 112, 74, 1)'
                });
            });
        });

    } else {
        $('header .h-bg > div').removeClass().addClass('bg');

        //gnb .sub-manu
        $('header .gnb').on({
            mouseover : function(){
                $('header .sub-menu, header .bg').stop().slideDown();
            },
            mouseout : function(){
                $('header .sub-menu, header .bg').stop().slideUp();
            }
        });
       
    }

    $(window).resize(function () {
        var rewinW = $(window).width();
        console.log('화면 줄였을 때 창너비: ' + rewinW);

        if (rewinW < 1024) {
            $('header .h-bg > div').removeClass().addClass('mbg');

            //.m-menu
            $('.m-menu').click(function (e) {
                e.preventDefault();

                $(this).toggleClass('active');
                $('.m-menu span').css({
                    backgroundColor: '#fff'
                });
                $('header .h-bg .mbg, .gnb, .lnb').stop().slideDown();
                $('header .lnb .sns a').css({
                    backgroundPosition: 'right'
                });
                $('.m-menu').click(function () {
                    $('header .h-bg .mbg, .gnb').stop().slideUp();
                    $('.lnb').stop().hide();
                    $('.m-menu span').css({
                        backgroundColor: 'rgba(0, 112, 74, 1)'
                    });
                    $('header .lnb .sns a').css({
                        backgroundPosition: 'left'
                    });
                });
            });

            $()
        } else {
            $('header .h-bg > div').removeClass().addClass('bg');

            //gnb .sub-manu
            $('header .gnb').on({
                mouseover : function(){
                    $('header .sub-menu, header .bg').stop().slideDown();
                },
                mouseout : function(){
                    $('header .sub-menu, header .bg').stop().slideUp();
                }
            });
        }

    });



});
