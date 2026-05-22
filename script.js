var swiper = new Swiper(".home-slider", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 2,
      slideShadows: true,
    },
    loop:true,
    autoplay:{
        delay:3000,
        disableOnINteraction:false,
    }
  });
  //for testimonal
  var slide = document.getElementById("slide");
  var upArrow = document.getElementById("upArrow");
  var downArrow = document.getElementById("downArrow");

let x = 0;
upArrow.onclick = function(){
  if(x > "-90"){
  x = x - 300;
  slide.style.top = x+ "px";
}
}
downArrow.onclick = function(){
  if(x < 0){
  x = x + 300;
  slide.style.top = x+ "px";
}
}