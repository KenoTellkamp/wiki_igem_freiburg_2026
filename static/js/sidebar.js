document.addEventListener("DOMContentLoaded", function() {
    let headerHeight = document.querySelector('header').offsetHeight;

    // Handle click events
    document.querySelectorAll('#sidebar ul li a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // prevents default behaviour to make modifying possible

            // Remove 'active' class from all sidebar links
            document.querySelectorAll('#sidebar ul li a').forEach(link => {
                link.classList.remove('active');
            });

            // Add 'active' class to the clicked link
            this.classList.add('active');

            var targetElement = document.querySelector(this.getAttribute('href'));
            // defines how the and where to scroll
            window.scrollTo({
                top: targetElement.offsetTop - headerHeight,
                behavior: 'smooth'
            });

            // logs clicked class as proof that selection is working 
            console.log(targetElement);
        });
    });

    // Toggle function for submenu only if the dropdown-button gets clicked
    const pointsWithSubpoints = document.querySelectorAll('#sidebar li.has-subpoints');
    pointsWithSubpoints.forEach(point => {
        const dropdownButton = point.querySelector('.dropdown-button');
        if (dropdownButton) {
            dropdownButton.addEventListener('click', (event) => {
                event.preventDefault(); // Prevent the default button behavior
                event.stopPropagation(); // Stop the event from propagating to parent elements

                const subpoints = point.querySelector('.subpoints');

                if (subpoints) {
                    subpoints.classList.toggle('visible');
                }

                // Call toggleRotate to rotate the image
                toggleRotate(dropdownButton);
            });
        }
    });
    function toggleRotate(button) {
        const img = button.querySelector('img');
        img.classList.toggle('rotate_button');
    }

    // Handle scroll events
    var sections = document.querySelectorAll('main section');
    var sidebarLinks = document.querySelectorAll('#sidebar ul li a');

    var observerOptions = {
        root: null,
        rootMargin: `-${headerHeight}px 0px 0px 0px`,
        threshold: 0.5 // Adjust this value as needed
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {  
                // Remove 'active' class from all sidebar links
                sidebarLinks.forEach(link => {
                    link.classList.remove('active');
                });
                // Add 'active' class to the corresponding sidebar link
                let activeLink = document.querySelector(`#sidebar ul li a[href="#${entry.target.id}"]`);
                console.log(activeLink)

                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    // Observe each section
    sections.forEach(section => {
        observer.observe(section);
    });
});


/* 
function getSiblings(element) {
  // Get the parent element
  const parent = element.parentElement;
  // Get all child elements of the parent
  const children = Array.from(parent.children);
  // Filter out the original element to get only the siblings
  return children.filter(child => child !== element);
}

function getParent(child_selector) {
    let child = document.querySelector(child_selector);
    return child.parentElement;
}

let parent = getParent("#sidebar")
console.log(parent) */