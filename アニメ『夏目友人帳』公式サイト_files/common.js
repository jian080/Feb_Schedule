/**
 * common.js
 *
 *  version --- 1.0
 *  updated --- 2017/11/30
 */

/* !pageScroll -------------------------------------------------------------- */
$(window).on('load resize', function () {
    $('a.js-scroll, .js-scroll a').each(function () {
        $(this).unbind('click').bind("click keypress", function (e) {
            e.preventDefault();
            var target = $(this).attr('href');
            var targetY = $(target).offset().top;
            var parent = 'html,body';
            $(parent).animate({
                    scrollTop: targetY
                },
                400
            );
            return false;
        });
    });
});

/* !common --------------------------------------------------- */
$(function () {
    //スマホグローバルナビ
    $(".btn-menu,.overlay,.pc_top_btn").click(function () {
        $("#g-navi").animate({
            height: 'toggle',
            opacity: 'toggle'
        }, 'first');
        $('.btn-menu,.overlay').toggleClass("is-active");
    });

    $(window).resize(function () {
        setTimeout(function () {
            if ($(window).width() > 767) {
                $(".btn-menu,.overlay").removeClass('is-active');
                $("#g-navi").attr("style", "");
            }
        }, 500);
    });

    var scrollTop = 0; 
    $(window).scroll(function () {
        scrollTop = $(window).scrollTop();
      if(scrollTop > $("#contents").offset().top){
          $('.btn-menu').addClass("is_fixed");
        }else{
          $('.btn-menu').removeClass("is_fixed");
        }
    });
    
    $(".js-tab").each(function(){
        var $this = $(this), 
            $target = $this.children('.js-tab-target').find('a'), 
            $box = $this.children('.js-tab-box');
        $target.click(function(){
          $target.removeClass("is-active");
          $(this).addClass("is-active");
          var active = $(this).attr('href');
          $box.addClass('is-hide');
          $(active).removeClass('is-hide');
          return false;
        });
    });
    
    $('.js-toggle').each(function(){
        var $target = $(this).find('.js-toggle-target'),
            $box = $(this).find('.js-toggle-box');
        $target.click(function(){
            if($(this).hasClass('is-active')){
                $(this).removeClass('is-active');
                $box.stop().slideUp(200);
            }else{
                $(this).addClass('is-active');
                $box.stop().slideDown(200);
            }
        });
    }); 

    // top
    $('.mv_slick').slick({
        dots: true,
        arrows:false,
        autoplay:false,
        autoplaySpeed:3000,
        centerMode: true,
        variableWidth: true,
        infinite:true,
        slidesToShow: 1,
        responsive: [
        {
          breakpoint: 767,
          settings: {
            centerMode: false,
            variableWidth: false,
          }
        },
      ]
    });

    const special_swiper = new Swiper(".special_swiper", {
        loop: false,
        slidesPerView: 'auto',
        spaceBetween: 16,
        centeredSlides: false,
        breakpoints: {
        // 768px以上の場合
            768: {
                spaceBetween: 32,
            }
        },
        // ナビボタンが必要なら追加
        navigation: {
            nextEl: ".special_swiper .swiper-button-next",
            prevEl: ".special_swiper .swiper-button-prev"
        }
    });

    $('.about_movie_slick').slick({
        dots: true,
        arrows:true,
        autoplay:false,
        centerMode: true,
        variableWidth: true,
        infinite:true,
        slidesToShow: 1,
    });

    $('.character_detail_slick').slick({
        dots: false,
        arrows:true,
        autoplay:false,
        // centerMode: true,
        // variableWidth: true,
        infinite:true,
        slidesToShow: 1,
    });

    $('.fancybox').fancybox({
        infobar: false,
        toolbar: false,
        arrows: false,
        smallBtn: false,
        backFocus: false,
        touch: false,
        loop :true,
    });
});

document.addEventListener('DOMContentLoaded', function () {
    // 本文の外部リンクを別タブで開くように変更
    const textBlock = document.querySelector('.news_detail_cont');
    if(textBlock){
        const links = textBlock.querySelectorAll('a[href]');
        links.forEach(function (link) {
            const domain = "www.natsume-anime.jp";
            const domain02 = "59.106.222.117";
            if (link.href.indexOf(domain) === -1 && link.href.indexOf(domain02) === -1 ) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });
    }

    // 画像を右クリックできないように設定
    document.querySelectorAll('img').forEach(function(img) {
        img.oncontextmenu = function() {
            return false;
        };
    });
});