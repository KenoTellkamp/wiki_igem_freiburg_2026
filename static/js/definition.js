    document.addEventListener("DOMContentLoaded", function() {
      console.log("Test");
      const tooltips = document.querySelectorAll('.tooltip');
    
      tooltips.forEach(tooltip => {
        // Handle hover for desktop
        tooltip.addEventListener('mouseenter', function() {
          const rect = tooltip.getBoundingClientRect();
          const tooltipWidth = 200; // Same as the max-width in CSS
    
          // Check if the tooltip would extend beyond the right edge of the screen
          if (rect.right + tooltipWidth > window.innerWidth) {
            tooltip.classList.add('tooltip-right');
          } else {
            tooltip.classList.remove('tooltip-right');
          }
        });
    
        // Handle click for mobile
        tooltip.addEventListener('click', function(event) {
          event.preventDefault();
          tooltip.classList.toggle('active');
        });
      });
    
      // Close tooltip when clicking outside
      document.addEventListener('click', function(event) {
        tooltips.forEach(tooltip => {
          if (!tooltip.contains(event.target)) {
            tooltip.classList.remove('active');
          }
        });
      });
    });