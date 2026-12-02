/* The site header, main menu and footer, shared by every page.
   To add, remove, rename, or reorder a menu item, edit the MENU list below.
   Each page has an empty <header id="site-header"> with this script right after it,
   so the menu is filled in before the page is shown, and an empty
   <footer id="site-footer"> at the end, filled in once the page has loaded.
   The markup works with both themes in css/; each theme shows the parts it uses. */
(function () {
  var MENU = [
    ["index.html", "Home"],
    ["course.html", "Course"],
    ["contest.html", "Contest"],
    ["lab.html", "Drone Lab"],
    ["register.html", "Register", "nav-cta"]
  ];

  // Links back to the main Northern Campus site, shown in the footer.
  var COLLEGE = [
    ["https://northern.feitian.edu/", "Northern Campus home"],
    ["https://northern.feitian.edu/academics/", "Academics"],
    ["https://northern.feitian.edu/admissions/", "Admission & Aid"],
    ["https://northern.feitian.edu/about/about-us/", "Who We Are"]
  ];

  // The current page's file name; the site root counts as index.html.
  var page = window.location.pathname.split("/").pop() || "index.html";

  var WORDMARK =
    '<span class="wordmark" aria-hidden="true">' +
      '<span class="wm-big">Northern</span>' +
      '<span class="wm-small">Campus · Fei Tian College</span>' +
    "</span>";

  var header = document.getElementById("site-header");
  if (header) {
    var links = MENU.map(function (item) {
      var current = item[0] === page ? ' aria-current="page"' : "";
      var cls = item[2] ? ' class="' + item[2] + '"' : "";
      return '<a href="' + item[0] + '"' + cls + current + ">" + item[1] + "</a>";
    }).join("\n      ");

    header.innerHTML =
      '<div class="container">' +
        '<a class="brand" href="index.html">' +
          '<span class="brand-text">Fei Tian College Northern Campus ' +
            '<span class="brand-sub"><span class="sep">· </span>Drone Program</span></span>' +
          WORDMARK +
          '<span class="wm-program" aria-hidden="true">Drone Program</span>' +
        "</a>" +
        '<nav class="nav" aria-label="Main">' + links + "</nav>" +
      "</div>";
  }

  function list(items) {
    return "<ul>" + items.map(function (item) {
      return '<li><a href="' + item[0] + '">' + item[1] + "</a></li>";
    }).join("") + "</ul>";
  }

  function fillFooter() {
    var footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-top">' +
          '<div class="footer-brand">' +
            WORDMARK +
            "<p>Take Flight drone program</p>" +
          "</div>" +
          '<div class="footer-cols">' +
            "<div><h2>Drone Program</h2>" + list(MENU) + "</div>" +
            "<div><h2>Northern Campus</h2>" + list(COLLEGE) + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">Fei Tian College Northern Campus · Middletown, NY</div>' +
      "</div>";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fillFooter);
  } else {
    fillFooter();
  }
})();
