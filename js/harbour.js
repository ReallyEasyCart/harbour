// phone menu drawer
$(document).on('click', '[data-hb-menu]', function (e) {
    e.preventDefault();
    var open = $(this).data('hb-menu') === 'open';
    $('.hb-drawer').prop('hidden', ! open);
    $('body').toggleClass('hb-drawer-open', open);
});
