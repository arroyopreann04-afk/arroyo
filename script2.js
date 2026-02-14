$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");

  let isOpened = false;

  btn_open.click(function () {

    if (!isOpened) {

      
      // Open envelope
      envelope.addClass("open").removeClass("close");

      // Change button text
      btn_open.text("yes");

      // Optional: add soft style change
      btn_open.css({
        backgroundColor: "#ff8fb1",
        color: "#fff",
        transition: "0.3s"
      });

      isOpened = true;

    } else {

      // Second click → go to next page
      window.location.href = "meme.html";
    }
$("<div class='pop-heart'>🤍</div>")
  .appendTo("body")
  .fadeOut(1000, function () { $(this).remove(); });

});
})
