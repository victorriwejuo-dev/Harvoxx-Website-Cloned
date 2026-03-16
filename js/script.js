function scrollToTop() {
    window.scrollTo({
      top:0,
      behavior: 'smooth'
    })
}



function checkScrolled() {
   const scrollBtn = document.getElementById('scroll-to-top');
   if (window.scrollY > 200) {
     scrollBtn.style.opacity = '1';
     scrollBtn.style.pointerEvents = 'auto';
   } else {
     scrollBtn.style.opacity = '0';
    scrollBtn.style.pointerEvents = 'none';
   }
}

setInterval(checkScrolled, 100);