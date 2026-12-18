document.addEventListener ('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
            });
        });
    })

    // ============================================
    // JS Showcase: Demo 1 — Counter
    // ============================================
    const counterValue = document.getElementById('counterValue');
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');
    const resetBtn = document.getElementById('resetBtn');

    if (counterValue && incrementBtn && decrementBtn && resetBtn) {
        let count = 0;

        function updateCounter() {
            counterValue.textContent = count;
            counterValue.classList.remove('negative', 'positive');
            if (count < 0) {
                counterValue.classList.add('negative');
            } else if (count > 0) {
                counterValue.classList.add('positive');
            }
        }

        incrementBtn.addEventListener('click', () => {
            count++;
            updateCounter();
        });

        decrementBtn.addEventListener('click', () => {
            count--;
            updateCounter();
        })
    }