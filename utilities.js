window.onload = function() {
    const modeToggle = document.getElementById("mode-toggle");
    
    const logo = document.getElementById("logo")

    modeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            modeToggle.textContent = "Switch to Light Mode";
            logo.src = "images/dark_mode_logo.png";
        } else {
            modeToggle.textContent = "Switch to Dark Mode";
            logo.src = "images/tierra-logo.png";
        }
    });

    // Initialize Granim for the gradient bar (from Granim.js example website: https://sarcadass.github.io/granim.js/examples.html)
    var granimInstance = new Granim({
        element: '#canvas-basic',
        direction: 'left-right',
        isPausedWhenNotInView: true,
        states : {
            "default-state": {
                gradients: [
                    [
                        { color: '#1b263b', pos: .2 },
                        { color: '#415a77', pos: .8 },
                        { color: '#f4c2c2', pos: 1 }
                    ], [
                        { color: '#778da9', pos: 0 },
                        { color: '#caf0f8', pos: .2 },
                        { color: '#f4c2c2', pos: .75 }
                    ],
                ]
            }
        }
    });
};