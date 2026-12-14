/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav > .greedy-nav__toggle');
var $vlinks = $('#site-nav .visible-links');
var $vlinks_persist_tail = $vlinks.children("*.persist.tail");
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

// Room for the menu items. On narrow (portrait phone) screens there is no
// room, so Research, Experience and CV always go in the burger menu.
function spaceForLinks() {
  if (window.innerWidth < 600) {
    return 0;
  }
  return $btn.hasClass('hidden') ? $nav.width() : $nav.width() - $btn.width() - 30;
}

// Total width of the visible menu items (the name is positioned separately,
// so the width of the list itself does not include it).
function linksWidth() {
  var total = 0;
  $vlinks.children().each(function () {
    total += $(this).outerWidth(true);
  });
  return total;
}

function updateNav() {

  var availableSpace = spaceForLinks();

  // The visible list is overflowing the nav
  if (linksWidth() > availableSpace) {

    while (linksWidth() > availableSpace && $vlinks.children("*:not(.persist)").length > 0) {
      // Record the width of the list
      breaks.push(linksWidth());

      // Move item to the hidden list
      $vlinks.children("*:not(.persist)").last().prependTo($hlinks);

      availableSpace = spaceForLinks();

      // Show the dropdown btn
      $btn.removeClass("hidden");
    }

    // The visible list is not overflowing
  } else {

    // There is space for another item in the nav
    while (breaks.length > 0 && availableSpace > breaks[breaks.length - 1]) {
      // Move the item to the visible list
      if ($vlinks_persist_tail.children().length > 0) {
        $hlinks.children().first().insertBefore($vlinks_persist_tail);
      } else {
        $hlinks.children().first().appendTo($vlinks);
      }
      breaks.pop();
    }

    // Hide the dropdown btn if hidden list is empty
    if (breaks.length < 1) {
      $btn.addClass('hidden');
      $btn.removeClass('close');
      $hlinks.addClass('hidden');
    }
  }

  // Keep counter updated
  $btn.attr("count", breaks.length);

  // update masthead height and the body/sidebar top padding
  // (full height, even if the bar is currently shrunk by scrolling)
  var barScale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-scale')) || 1;
  var mastheadHeight = $('.masthead').height() / barScale;
  $('body').css('padding-top', mastheadHeight + 'px');
  if ($(".author__urls-wrapper button").is(":visible")) {
    $(".sidebar").css("padding-top", "");
  } else {
    $(".sidebar").css("padding-top", mastheadHeight + "px");
  }

}

// Window listeners

$(window).on('resize', function () {
  updateNav();
});
screen.orientation.addEventListener("change", function () {
  updateNav();
});

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();
