$(document).ready(function () {
    //////////////////////////////////


    /* header sub-menu 모바일 버전 */
    var winW = $(window).width();
    //console.log('처음로드됐을 때 창너비: ' + winW);

    if (winW < 1024) {
        $('header .h-bg > div').removeClass().addClass('mbg');

        //.m-menu
        $('.m-menu').click(function () {
            $('.gnb').click(function (e) {
                e.preventDefault();
            });

            $(this).toggleClass('active');
            $('.m-menu span').css({
                backgroundColor: '#fff'
            });

            $('header .h-bg .mbg, .gnb, .lnb').stop().slideToggle();

        });

        $('header .gnb-menu').click(function () {
            /*e.preventDefault();*/
            //$('.gnb-menu li').first().find('.sub-menu').slideUp();

            $(this).find('.sub-menu').slideToggle().parent().siblings().find('.sub-menu').slideUp();
        });

    } else {
        $('header .h-bg > div').removeClass().addClass('bg');

        //gnb .sub-manu
        $('header .gnb').on({
            mouseover: function () {
                $('header .sub-menu, header .bg').stop().slideDown();
            },
            mouseout: function () {
                $('header .sub-menu, header .bg').stop().slideUp();
            }
        });

    }

    $(window).resize(function () {
        var rewinW = $(window).width();
        //console.log('화면 줄였을 때 창너비: ' + rewinW);

        if (rewinW < 1024) {
            $('header .h-bg > div').removeClass().addClass('mbg');

            //.m-menu
            $('.m-menu').click(function () {
                $('.gnb').click(function (e) {
                    e.preventDefault();
                });

                $(this).toggleClass('active');

                $('header .h-bg .mbg, .gnb, .lnb').stop().slideToggle();
                $('.m-menu span').css({
                    backgroundColor: '#fff'
                });
            }).find('span').css('background-color', 'rgb(0, 112, 74)');

            $('header .gnb-menu').click(function () {
                /*e.preventDefault();*/
                //$('.gnb-menu li').first().find('.sub-menu').slideUp();

                $(this).find('.sub-menu').slideToggle().parent().siblings().find('.sub-menu').slideUp();
            })
        } else {
            $('header .h-bg > div').removeClass().addClass('bg');

            //gnb .sub-manu
            $('header .gnb').on({
                mouseover: function () {
                    $('header .sub-menu, header .bg').stop().slideDown();
                },
                mouseout: function () {
                    $('header .sub-menu, header .bg').stop().slideUp();
                }
            });
        }

    });



    //main-slide 만들기
    //슬라이드 이미지 화면크기에 따라 모바일 이미지로 변경하기



    /* if (winW < 769) {
        $('.main-wrap li:first img').attr('src', 'image/01_mainslide/m_main-slide1.jpg');
        $('.main-wrap li:nth-child(2) img').attr('src', 'image/01_mainslide/m_main-slide2.jpg');
        $('.main-wrap li:nth-child(3) img').attr('src', 'image/01_mainslide/m_main-slide3.jpg');
        $('.main-wrap li:last img').attr('src', 'image/01_mainslide/m_main-slide1.jpg');
    } else {
        $('.main-wrap li:first img').attr('src', 'image/01_mainslide/main-slide1.jpg');
        $('.main-wrap li:nth-child(2) img').attr('src', 'image/01_mainslide/main-slide2.jpg');
        $('.main-wrap li:nth-child(3) img').attr('src', 'image/01_mainslide/main-slide3.jpg');
        $('.main-wrap li:last img').attr('src', 'image/01_mainslide/main-slide1.jpg');
    }




    var rewinW = $(window).resize(function () {
        var rewinW = $(window).width();
        //console.log('화면 줄였을 때 창너비: ' + rwinW);

        if (rewinW < 769) {
            $('.main-wrap li:first img').attr('src', 'image/01_mainslide/m_main-slide1.jpg');
            $('.main-wrap li:nth-child(2) img').attr('src', 'image/01_mainslide/m_main-slide2.jpg');
            $('.main-wrap li:nth-child(3) img').attr('src', 'image/01_mainslide/m_main-slide3.jpg');
            $('.main-wrap li:last img').attr('src', 'image/01_mainslide/m_main-slide1.jpg');
        } else {
            $('.main-wrap li:first img').attr('src', 'image/01_mainslide/main-slide1.jpg');
            $('.main-wrap li:nth-child(2) img').attr('src', 'image/01_mainslide/main-slide2.jpg');
            $('.main-wrap li:nth-child(3) img').attr('src', 'image/01_mainslide/main-slide3.jpg');
            $('.main-wrap li:last img').attr('src', 'image/01_mainslide/main-slide1.jpg');
        }

    });
 */




    //1) main-pager 초기 세팅
    $('main .page-btn li:first').css({
        outline: '1px solid rgb(208, 17, 43)',
        backgroundColor: 'rgb(208, 17, 43)'
    });

    //슬라이드 오른쪽 이동 함수
    var page = 0;
    const totcnt = 3;
    var moveBtn = 0; //0-클릭전, 1-클릭 후
    var pager; //페이지 순서 담아줄 변수

    var sideSlide = function (c) {
        //만약 오른쪽 버튼을 눌러서 호출했을 때, 자동호출 지우기
        if (c === 1) clearAutoSide();

        $('.main-wrap').animate({
            left: '-100%'
        }, 1000, function () {
            $(this).append($('.main-wrap li').first()).css({
                left: 0
            });

            if (c === 1) moveBtn = 0;
        });

        //페이저변경
        pager = $('.main-wrap li').eq(1).attr('data-seq');
        if (c === 0) chgBtn(Number(pager));
        //인터벌로 함수 실행될 때만 메뉴변경
    };

    ////////슬라이드 자동실행/////////
    var intcall_side; //인터벌 담을 변수
    var autoCallSide = function () {
        intcall_side = setInterval(function () {
            sideSlide(0);
        }, 3000);
    };

    //////자동실행 함수 지우기///////
    var tcall_side; //타임아웃용 변수

    var clearAutoSide = function () {
        //인터벌 지우기
        clearInterval(intcall_side);

        //타임아웃 지우기
        clearTimeout(tcall_side);

        //타임아웃 세팅 - 인터발 재가동
        tcall_side = setTimeout(function () {
            autoCallSide();
        }, 3000);
    };

    ////////페이저 순서변경/////////
    var chgBtn = function (n) {
        $('main .page-btn li').eq(n).addClass('selB').css({
            outline: '1px solid rgb(208, 17, 43)',
            backgroundColor: 'rgb(208, 17, 43)'
        }).siblings().removeClass('selB').css({
            outline: '0',
            backgroundColor: '#fff'
        });

    };


    $(function () {
        //자동함수 호출
        autoCallSide();

        $('.main-wrap').on({
            mouseover: function () {
                clearInterval(intcall_side);
            },
            mouseout: function () {
                autoCallSide();
            }
        });


        $('.main-pager span').click(function () {

            if (moveBtn === 1) return false;

            moveBtn = 1;

            //클릭된 버튼의 이전/다음 구분
            //index(제한조건) : 제한조건 내의 요소 순번 리턴
            var idx = $(this).index('.main-pager span');

            if (idx) {
                sideSlide(1);
            } else {

                //1. 맨 뒤 li를 맨 앞으로 이동(prepend), 동시에 left값을 변경
                //2. left값을 0으로 애니매이션 이동
                var tg = $('.main-wrap');

                tg.prepend(tg.find('li').last()).css({
                    left: '-100%'
                }).animate({
                    left: 0
                }, 1000, function () {
                    moveBtn = 0; //클릭막기 해제
                });

                //왼쪽 버튼을 클릭해도 자동호출 지우기!
                clearAutoSide();

                //페이저변경
                //왼쪽 이동 시 페이저 순번 - 항상 첫번째 li(idx 0)가 보여짐
                pager = tg.find('li').eq(0).attr('data-seq');
            }

            //if~else문을 통해서 각각 bseq에 값이 담긴 것을 한번에 실행!
            chgBtn(Number(pager));

        });

    });






    /* MENU */



    /* $('.category .menuTap').click(function(e){
        e.preventDefault();
        
        var idx = $(this).parents('li').index();
        console.log('클릭된 탭메뉴의 li인덱스: '+idx);
    }); */




    /* food-list */
    $('.category li').click(function (e) {
        e.preventDefault();


        $('.menu a').click(function(e){
            e.preventDefault();
        });

        $(this).addClass('on').siblings().removeClass('on');
        var foodNum = $('.category li.on .food-wrap li').length;
        //console.log(foodNum);


        //food-list 너비값 구하기
        $(this).find('.food-list').css({
            width: foodNum * 250
        });

        //슬라이드 구현하기
    var currentPage = 0;
    var changepage = function () {

        $('.category > li .food-list').animate({
            left: -(currentPage * 251)
        }, 600);
    };


    //다음 버튼 클릭
    $('.menu-pager .next').click(function (e) {
        e.preventDefault();

        if (currentPage < foodNum - 5) {//currentPage < count - 4중에 count - 4는 가려진 갯수
            currentPage = currentPage + 1; //currentPage++;과 같다.

            changepage();
        }

        if(currentPage > 1) {
            $('.category > li').click(function(){
                $('.food-list').css({
                    left: 0
                });
            });
        };

        //console.log('currentPage클릭된 수: '+currentPage);
    });

    //이전 버튼 클릭
    $('.menu-pager .prev').click(function (e) { //currentPage값이 얼마고 얼마가됐을때 값을 얼마를 넣어줘야되는지 생각하기
        e.preventDefault();

        //최대누를수 있는 숫자 2(즉, 1번의 클릭)
        if (currentPage > 1) {
            currentPage = currentPage - 1;
            changepage();
        }

    });
    }); //click()

    $('.menu-pager .next, .menu-pager .prev').click(function (e) {
        e.preventDefault();
    });



    /* HOTNOW */
    var hoff = $('.hotnow .hotOff');

    function blink() {
        hoff.fadeToggle(250).fadeToggle(150).fadeOut(3200, function () {
            $(this).delay(1200);
        });
    }
    setInterval(blink, 600);



    //$('.hotnow-container').scroll(hotnowScTop, function () { });

    /* HOTNOW 매장리스트 갯수 구하기 */
    var fcNum = $('.franchise-list ul').find('li');
    fcNum = fcNum.length;
    //console.log(fcNum);

    document.getElementById('listN').innerHTML = fcNum;

    /* 현재시간&날짜 구하기 */
    var today = new Date();

    var month = ('0' + (today.getMonth() + 1)).slice(-2);
    var day = ('0' + today.getDate()).slice(-2);

    var hours = ('0' + today.getHours()).slice(-2);
    var minutes = ('0' + today.getMinutes()).slice(-2);

    var time = hours + ':' + minutes;

    //console.log(time);
    // 결과 : 15:47:29

    //요일변환하기
    nowDay = today.getDay();

    switch (nowDay) {
        case 0:
            nowDay = '일';
            break;
        case 1:
            nowDay = '월';
            break;
        case 2:
            nowDay = '화';
            break;
        case 3:
            nowDay = '수';
            break;
        case 4:
            nowDay = '목';
            break;
        case 5:
            nowDay = '금';
            break;
        case 6:
            nowDay = '토';
            break;
    }

    //console.log(nowDay); //화

    var hnTime = month + '.' + day + ' ' + nowDay + ' ' + time;
    //console.log(hnTime);
    // 결과 : 02.21 화 00:14

    document.getElementById('hotnowTime').innerHTML = hnTime;




    /* thumnail 슬라이드 */

    $(function () {
        //슬라이드 오른쪽 이동 함수
        var thumBtn = 0; //0-클릭전, 1-클릭 후
        var num; //alt값을 담아줄 변수

        var sideSlide = function (c) {
            if (c === 0) {
                $('article.hotnow .thum-wrap .txt-wrap h4').text(num);
            };
            //만약 오른쪽 버튼을 눌러서 호출했을 때, 자동호출 지우기
            if (c === 1) {
                clearAutoSide()
                fcName()
            };

            $('.thum-slide').animate({
                left: '-100%'
            }, 1000, function () {
                $(this).append($('.thum-slide li').first()).css({
                    left: 0
                });

                if (c === 1) thumBtn = 0;
            });

            num = $('.thum-slide li').eq(0).find('img').attr('alt');
            //console.log(num);

        };

        

        ////////슬라이드 자동실행/////////
        var fcName = function () {
            $('article.hotnow .thum-wrap .txt-wrap h4').text(num);
        };

        var intcall_side; //인터벌 담을 변수
        var autoCallSide = function () {
            intcall_side = setInterval(function () {
                sideSlide(0);
            }, 3000);
        };

        //////자동실행 함수 지우기///////
        var tcall_side; //타임아웃용 변수

        var clearAutoSide = function () {
            //인터벌 지우기
            clearInterval(intcall_side);

            //타임아웃 지우기
            clearTimeout(tcall_side);

            //타임아웃 세팅 - 인터발 재가동
            tcall_side = setTimeout(function () {
                autoCallSide();
            }, 3000);
        };

        



        $(function () {
            

            //자동함수 호출
            autoCallSide();

            $('.thum-slide').on({
                mouseover: function () {
                    clearInterval(intcall_side);
                },
                mouseout: function () {
                    autoCallSide();
                }
            });

    


            $('.thum-pager span').click(function () {

                if (thumBtn === 1) return false;

                thumBtn = 1;



                //클릭된 버튼의 이전/다음 구분
                //index(제한조건) : 제한조건 내의 요소 순번 리턴
                var idx = $(this).index('.thum-pager span');

                if (idx) {
                    sideSlide(1);

                } else {

                    //1. 맨 뒤 li를 맨 앞으로 이동(prepend), 동시에 left값을 변경
                    //2. left값을 0으로 애니매이션 이동
                    var tg = $('.thum-slide');

                    tg.prepend(tg.find('li').last()).css({
                        left: '-100%'
                    }).animate({
                        left: 0
                    }, 1000, function () {
                        thumBtn = 0; //클릭막기 해제
                    });

                    //왼쪽 버튼을 클릭해도 자동호출 지우기!
                    fcName(num);
                    clearAutoSide();


                }

            });

        });

    }); //document





    /* EVENT */

    $('article.event .prev').click(function (e) {
        e.preventDefault();

        goSlide(0);
    });

    $('article.event .next').click(function (e) {
        e.preventDefault();

        goSlide(1);
    });

    var evtpage = 0;
    var prot = 0; //광클금지 상태값 (0-허용, 1-막기)
    var evtpager; //페이지 순서담아줄 변수
    const totevt = $('.event-list li').length;

    //console.log(totevt);


    function goSlide(bang) {
        //광클금지 설정
        if (prot === 1) return false;
        prot = 1;

        var etg = document.querySelector('.event-list'); //querySelector : 내가 선택한 선택자를 불러와 (대상이 여러개였을 때 첫번째)
        var etg2 = etg.querySelectorAll('.event-list li'); // 5개 전부 반환

        //console.log('이미지 갯수 : ' + etg2.length);

        if (bang === 0) {
            //이전, 왼쪽 버튼

            // 맨 뒤의 이미지를 맨 앞으로 이동
            // insertBefore(넣을 요소, 넣을 요소 위치)
            etg.insertBefore(etg2.item(etg2.length - 1), etg2.item(0));

        } else if (bang === 1) {
            //다음, 오른쪽 버튼 

            //맨 앞의 이미지를 맨 뒤로 이동
            etg.appendChild(etg2.item(0));
        }

        //변경된 순서의 이미지를 다시 읽어와
        //그리고 클래스를 새로 부여해줘
        etg2 = etg.querySelectorAll('.event-list li');

        for (var i = 0; i < etg2.length; i++) {
            //etg2[i].setAttribute('class', 'i' + (i + 1));
            etg2[i].setAttribute('class', 'i' + (i + 1));

            //광클 금지 상태값 변경
            setTimeout(function () {
                prot = 0;

            }, 500);
        }

        //페이저변경
        evtpager = $('.event-list li').eq(1).attr('data-seq');

        if (bang === 0) evtchgBtn(Number(evtpager));
        //인터벌로 함수 실행될 때만 메뉴변경
    }



    ////////페이저 순서변경/////////
    var evtchgBtn = function (n) {

        $('.event-pager .page-btn li').eq(n).addClass('selB').find('a').css({
            backgroundColor: 'rgb(208, 17, 43)',
            outline: '1px solid rgb(208, 17, 43)',
            boxSizing: 'border-box'
        }).parent().siblings().removeClass('selB').find('a').css({
            backgroundColor: '#ccc',
            outline: 0,
            borderRadius: '100px'
        });

        $('.event-pager .page-btn li a').click(function (e) {
            e.preventDefault();
        });
    };















});
