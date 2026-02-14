$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_close = $("#reset");

  let isOpened = false;

  btn_open.click(function () {
    if (!isOpened) {
      envelope.addClass("open").removeClass("close");
      btn_close.fadeOut(); // hide close button
      isOpened = true;
    } else {
      window.location.href = "ion.html";
    }
  });
});
