// loading
var url = window.location.href;

if (url.indexOf('#') > 0) {
    $(".o-loading-screen").hide();
    var target = url.substr(url.indexOf('#'));
    var scrolltop = $('#header').height();
    if (target != '#home') {
        $(window).on('load', function () {
            var targetY = $(target).offset().top - scrolltop; //header fixed
            var parent = (isUA.opera()) ? (document.compatMode == 'BackCompat') ? 'body' : 'html' : 'html,body';
            $(parent).animate(
                { scrollTop: targetY },
                10
            );
        });
    }
} else {
    $(".loading-shutter-logo").css('display', 'flex');
    var progress = 0;
    var imgCount = $('img').length;
    $("img").each(function () {
        var src = $(this).attr('src');
        $("<img>").attr('src', src).on('load', function () {
            progress++;
        });
    });
    setInterval(function () {
        var a = (progress / imgCount) * 100 + '%';
        $(".o-progressbar").css({
            'width': '100%'
            // 'width':a
        });
        $("#loading-progress").text(a);
    }, 100);


    setTimeout(function () {
        $(".loading-shutter-logo").addClass('active');
    }, 300);
    setTimeout(function () {
        $(".loading-shutter-logo").removeClass('active');
        $(".o-loading-screen").addClass('active');
    }, 3000);
    setTimeout(function () {
        $('.mv_slick').slick('slickPlay', true);
    }, 6000);
}