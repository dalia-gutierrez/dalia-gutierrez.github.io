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

// Whether every link fits in the top bar. On narrow (portrait phone)
// screens there is never room. Otherwise the links fit when the first one
// starts to the right of the name, with a small gap between them.
var minGap = 24;

function linksFit() {
  if (window.innerWidth < 600) {
    return false;
  }
  var $links = $vlinks.children("*:not(.persist)");
  if ($links.length === 0) {
    return true;
  }
  var firstLeft = $links.first()[0].getBoundingClientRect().left;
  var $name = $vlinks.children(".masthead__menu-item--lg").find("a");
  var nameRight = $name.length ? $name[0].getBoundingClientRect().right
                               : $nav[0].getBoundingClientRect().left;
  return firstLeft >= nameRight + minGap;
}

// Puts every link back in the top bar, in its original order.
function showAllLinks() {
  $hlinks.children().each(function () {
    if ($vlinks_persist_tail.length > 0) {
      $(this).insertBefore($vlinks_persist_tail.first());
    } else {
      $(this).appendTo($vlinks);
    }
  });
}

// Moves every link (except the name and the theme toggle) into the burger
// menu, in their original order.
function hideAllLinks() {
  $vlinks.children("*:not(.persist)").appendTo($hlinks);
}

function closeMenu() {
  $hlinks.addClass('hidden');
  $btn.removeClass('close');
}

// All or nothing: if every link fits in the bar, show them all; otherwise
// put them all in the burger menu.
function updateNav() {

  // Measure with every link in the bar and the burger button out of the way.
  showAllLinks();
  $btn.addClass('hidden');

  if (linksFit()) {
    closeMenu();
    $btn.attr("count", 0);
  } else {
    hideAllLinks();
    $btn.removeClass('hidden');
    $btn.attr("count", $hlinks.children().length);
  }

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

// Measure right away, and once more after the bar has finished resizing
// (its lettering changes size smoothly, which takes a moment).
var settleTimer = null;
function updateNavNowAndLater() {
  updateNav();
  clearTimeout(settleTimer);
  settleTimer = setTimeout(updateNav, 400);
}

$(window).on('resize', updateNavNowAndLater);
if (screen.orientation) {
  screen.orientation.addEventListener("change", updateNavNowAndLater);
}

$btn.on('click', function () {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

// Close the open burger menu when the page is clicked or tapped anywhere
// outside the menu and its button, or when Escape is pressed.
$(document).on('click', function (e) {
  if ($hlinks.hasClass('hidden')) {
    return;
  }
  if ($(e.target).closest($hlinks).length || $(e.target).closest($btn).length) {
    return;
  }
  closeMenu();
});

$(document).on('keydown', function (e) {
  if (e.key === 'Escape' && !$hlinks.hasClass('hidden')) {
    closeMenu();
  }
});

updateNav();

// Measure again once the web fonts and images have loaded, since the width
// of the menu items depends on the font.
$(window).on('load', function () {
  updateNav();
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(function () {
    updateNav();
  });
}
