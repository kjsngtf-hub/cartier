$(".right li").on("mouseenter", function () {
  vid = $(this).find("video").get(0); //li에서 video찾음
  vid.currentTime = 0; //0번 트랙으로 이동
  vid.play(); //재생

  $(this)
    .stop()
    .animate({ width: "35%" }, function () {
      /*비디오보이게함*/
      /*h3*/
      /*p*/
      $(this).find("video").stop().animate({ opacity: "0.8" });
      $(this).find("h3").stop().animate({ opacity: "1", right: "10px" }, 1000);
      $(this).find("p").stop().animate({ opacity: "1", right: "10px" }, 1500);
    });
});

$(".right li").on("mouseleave", function () {
  vid.pause();
  $(this).stop().animate({ width: "15%" });
  $("video").stop().animate({ opacity: "0" });
  $("h3").stop().animate({ opacity: "0", right: "-100px" });
  $("p").stop().animate({ opacity: "0", right: "-100px" });
});
