// phone menu drawer
$(document).on('click', '[data-hb-menu]', function (e) {
    e.preventDefault();
    var open = $(this).data('hb-menu') === 'open';
    $('.hb-drawer').prop('hidden', ! open).find('.is-open').removeClass('is-open');
    $('body').toggleClass('hb-drawer-open', open);
});

// in the drawer a department opens its sub links, their back button returns to the departments
$(document).on('click', '.hb-drawer .has-sub > a', function (e) {
    e.preventDefault();
    $(this).parent().addClass('is-open');
});
$(document).on('click', '[data-hb-sub]', function () {
    $(this).closest('.has-sub').removeClass('is-open');
});

// phone search, opened by the header's search icon
$(document).on('click', '[data-hb-search]', function () {
    $('.hb-header').toggleClass('hb-header--search');
    $('#search-q').focus();
});
