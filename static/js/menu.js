function toggleMenu() {
  var secondnavMenu = document.querySelector('.second-nav-menu');
  var menuButton = document.getElementById('menu-button');
  var exitButton = document.getElementById('exit-button');

  secondnavMenu.classList.toggle('active');
  menuButton.classList.toggle('active');
  exitButton.classList.toggle('active');
}


function toggleDropdown(event) {
  var dropdown = event.target.parentElement;
  dropdown.classList.toggle('active');

  // If the dropdown is active, add an event listener to the document
  if (dropdown.classList.contains('active')) {
      // This function will be called whenever you click anywhere in the document
      var closeDropdown = function(event) {
          // If the click was not inside the dropdown, close the dropdown
          if (!dropdown.contains(event.target)) {
              dropdown.classList.remove('active');
              // Remove the event listener now that the dropdown is closed
              document.removeEventListener('click', closeDropdown);
          }
      };

      // Add the event listener
      document.addEventListener('click', closeDropdown);
  }
}



document.addEventListener("DOMContentLoaded", function() {
    var headerHeight = document.querySelector('header').offsetHeight;
  
    // Handle click events
    document.querySelectorAll('#sidebar ul li a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove 'active' class from all sidebar links
        document.querySelectorAll('#sidebar ul li a').forEach(link => {
          link.classList.remove('active');
        });
  
        // Add 'active' class to the clicked link
        this.classList.add('active');
        
        var targetElement = document.querySelector(this.getAttribute('href'));
        
        window.scrollTo({
          top: targetElement.offsetTop - headerHeight,
          behavior: 'smooth'
        });
      });
    });

// Handle scroll events

  // Change logo size on scroll
    window.addEventListener("scroll", function() {
    const logo = document.querySelector(".logo");

    if (window.scrollY > 10) {
      logo.classList.add("scrolled");
    } else {
      logo.classList.remove("scrolled");
    }
  });

  
   
   window.addEventListener('scroll', function() {
    var fromTop = window.scrollY + headerHeight;

    // Check each subchapter
    document.querySelectorAll('#sidebar ul li a[href^="#"]').forEach(link => {
        var section = document.querySelector(link.getAttribute('href'));

        if (
            section.offsetTop <= fromTop &&
            section.offsetTop + section.offsetHeight > fromTop
        ) {
            // Remove 'active' class from all sidebar links
            document.querySelectorAll('#sidebar ul li a').forEach(link => {
                link.classList.remove('active');
            });
            document.querySelectorAll('.sidebar-chapter-background').forEach(link => {
                link.classList.remove('active');
                if (link.querySelector(".dropdown-button")) {
                    link.querySelector(".dropdown-button").querySelectorAll('img').forEach(arrow => arrow.classList.remove('rotate_button'));
                }
            });
            document.querySelectorAll(".subpoints").forEach(subpoint => {
                subpoint.classList.remove("visible");
                subpoint.classList.remove("active");
            });

            // Add 'active' class to the in-view section's link
            link.classList.add('active');

            if (link.parentElement.classList.contains("sidebar-chapter-background")) {
                link.parentElement.classList.add('active');
            }

            if (link.parentElement.querySelector(".subpoints")) {
                link.parentElement.querySelector(".subpoints").classList.add('visible');
                link.parentElement.querySelector(".subpoints").classList.add("active");
                link.parentElement.querySelector(".dropdown-button").querySelectorAll('img').forEach(arrow => arrow.classList.add('rotate_button'));
            }

            if (link.classList.contains("subpoint")) {
                link.parentElement.parentElement.classList.add("visible");
                link.parentElement.parentElement.classList.add("active");
                link.parentElement.parentElement.parentElement.classList.add("active");
                link.parentElement.parentElement.parentElement.querySelector(".dropdown-button").querySelectorAll('img').forEach(arrow => arrow.classList.add('rotate_button'));
            }
        }
     });
    });
});


// Smooth scrolling for references with class 'ref' to middle of screen (yes, it was copilot)
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a.ref, a[href^="#"]').forEach(function(link) {
    // Exclude links inside .sidebar-chapter-background
    if (link.closest('.sidebar-chapter-background')) return;

    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        let target = document.querySelector(href);
        if (!target) {
          // Try to find by name if id is not found
          target = document.querySelector(`[name="${href.slice(1)}"]`);
        }
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Optionally, update the URL hash:
          history.replaceState(null, '', href);
        }
      }
    });
  });
});
  
// Insert word break opportunities in reference links
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.references a', '.break-link').forEach(function (a) {
    a.innerHTML = a.innerHTML.replace(/\//g, '/<wbr>');
  });
});
