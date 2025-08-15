    document.addEventListener("DOMContentLoaded", function() {
      // This script isn't used currently
      const loadTime = new Date();
      larry_appeared = false;

      function everyFrame() {
        const now = new Date();
        time_on_page = (now - loadTime) / 1000;
        if (time_on_page > 10 && !larry_appeared) {
          console.log("Larry should appear");
          larry_appeared = true;
        }
        requestAnimationFrame(everyFrame);
    }

    requestAnimationFrame(everyFrame);
    });