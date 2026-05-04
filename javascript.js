document.addEventListener('DOMContentLoaded', () => {
    // --- 1. MOBILE MENU LOGIC ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            console.log('Menu state:', navLinks.classList.contains('active'));
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // --- 2. WORD COUNTER LOGIC ---
    const textArea = document.getElementById('statement');
    const wordCountDisplay = document.getElementById('wordCount'); // Fixed ID match

    if (textArea && wordCountDisplay) {
        textArea.addEventListener('input', () => {
            const words = textArea.value.trim().split(/\s+/).filter(word => word.length > 0);
            wordCountDisplay.textContent = `Words: ${words.length} / 500`;
            wordCountDisplay.style.color = words.length > 500 ? 'red' : 'inherit';
        });
    }

    // --- 3. FORM SUBMISSION ---
    const form = document.getElementById('mentorshipForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const button = form.querySelector('button');
            button.innerHTML = "Sending...";
            button.disabled = true;

            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    alert("Success! Application sent.");
                    form.reset();
                    wordCountDisplay.textContent = "Words: 0 / 500";
                } else {
                    alert("Oops! Problem submitting form.");
                }
            } catch (err) {
                alert("Connection error.");
            } finally {
                button.innerHTML = "SUBMIT APPLICATION";
                button.disabled = false;
            }
        });
    }
});