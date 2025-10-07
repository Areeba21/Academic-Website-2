// Testimonials Slider
$('.testimonial-slider').slick({
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 2,
    prevArrow:' <span class="prev"><img src="./images/left.png" alt=""></span>',
    nextArrow:'<span class="next"><img src="./images/right.png" alt=""></span>',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 2,
          infinite: true,
          dots: false
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 2,
        }
      }
  
    ]
  });
  
  
  
  