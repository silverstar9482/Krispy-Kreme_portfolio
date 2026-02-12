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
        }
    });




    $(window).scroll(function () {

        $('.his-img, .des-wrap').each(function (i) {

            var win = $(window).scrollTop();

            var eq1 = $('ul.his-content li').eq(0).offset().top;
            var eq2 = $('ul.his-content li').eq(1).offset().top;
            var eq3 = $('ul.his-content li').eq(2).offset().top;
            var eq4 = $('ul.his-content li').eq(3).offset().top;
            var eq5 = $('ul.his-content li').eq(4).offset().top;
            var eq6 = $('ul.his-content li').eq(5).offset().top;

            if (win < eq1) {
                $('.his-content > li:first .his-img').animate({
                    'opacity': '1',
                    'left': 0
                }, 700, function(){
                    $('.his-content > li:first .des-wrap').animate({
                        'opacity': '1',
                        'right': 0
                    }, 700);
                });
            }
            
            if(win > eq1+50) {
                $('.his-content > li:nth-child(2) .his-img').animate({
                    'opacity': '1',
                    'right': 0
                }, 700, function(){
                    $('.his-content > li:nth-child(2) .des-wrap').animate({
                        'opacity': '1',
                        'left': 0
                    }, 700);
                });
            }

            if(win > eq2+50) {
                $('.his-content > li:nth-child(3) .his-img').animate({
                    'opacity': '1',
                    'left': 0
                }, 700, function(){
                    $('.his-content > li:nth-child(3) .des-wrap').animate({
                        'opacity': '1',
                        'right': 0
                    }, 700);
                });
            }

            if(win > eq3+50) {
                $('.his-content > li:nth-child(4) .his-img').animate({
                    'opacity': '1',
                    'right': 0
                }, 700, function(){
                    $('.his-content > li:nth-child(4) .des-wrap').animate({
                        'opacity': '1',
                        'left': 0
                    }, 700);
                });
            }

            if(win > eq4+50) {
                $('.his-content > li:nth-child(5) .his-img').animate({
                    'opacity': '1',
                    'left': 0
                }, 700, function(){
                    $('.his-content > li:nth-child(5) .des-wrap').animate({
                        'opacity': '1',
                        'right': 0
                    }, 700);
                });
            }

            if(win > eq5+50) {
                $('.his-content > li:last-child .his-img').animate({
                    'opacity': '1'
                }, 1200, function(){
                    $('.his-content > li:last-child  .des-wrap').animate({
                        'opacity': '1'
                    }, 700);
                    $('.his-content > li:last-child  ul').animate({
                        'opacity': '1'
                    }, 1000);

                });
            }

        });
    });

    /* $(window).scroll( function(){
        	
        $('.his-img, .des-wrap').each( function(i){
            
            var bottom_of_element = $(this).offset().top + $(this).outerHeight() / 3;
            var bottom_of_window = $(window).scrollTop() + $(window).height();
            
            if( bottom_of_window > bottom_of_element ){
                $('.his-content > li .his-img').animate({
                    'opacity':'1',
                    'top':0
                },700);
                $('.his-content > li .des-wrap').animate({
                    'opacity':'1',
                    'top':'25%'
                },700);
            }
            
        }); 
    }); */




















});

