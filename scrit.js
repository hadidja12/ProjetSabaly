
  document.addEventListener( 'DOMContentLoaded', function() {
    var splide = new Splide( '.splide',{
        type: 'loop',
        autoplay: true,
        interval: 3000,
        aroows: false,
        perPage:2


    } );
    splide.mount();
  } );
