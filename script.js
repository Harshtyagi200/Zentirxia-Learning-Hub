// Modal for sign in
document.addEventListener('DOMContentLoaded', function() {
    // Create modal HTML
    const modalHTML = `
        <div id="signInModal" class="modal">
            <div class="modal-content">
                <span class="close">&times;</span>
                <h2>Sign In</h2>
                <form id="signInForm">
                    <input type="email" id="email" placeholder="Email" required>
                    <input type="password" id="password" placeholder="Password" required>
                    <button type="submit">Sign In</button>
                </form>
                <p>Don't have an account? <a href="#" id="registerLink">Register</a></p>
            </div>
        </div>
    `;

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Get DOM elements
    const modal = document.getElementById('signInModal');
    const signInBtn = document.querySelector('.nav-signin button');
    const closeBtn = document.querySelector('.close');
    const homeBtn = document.querySelector('.nav-home button');
    const aboutBtn = document.querySelector('.nav-aboutus button');
    const signInForm = document.getElementById('signInForm');

    // Sign in button click handler
    signInBtn.onclick = function() {
        modal.style.display = "block";
    }

    // Close button click handler
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    // Close modal when clicking outside
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // Form submission handler
    signInForm.onsubmit = function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Here you would typically handle authentication
        console.log('Sign in attempt:', { email, password });

        // For demo purposes, just close the modal
        modal.style.display = "none";
        alert('Signed in successfully!');
    }

    // Home button click handler
    homeBtn.onclick = function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // About button click handler
    aboutBtn.onclick = function() {
        const programSection = document.querySelector('.program-section');
        programSection.scrollIntoView({ behavior: 'smooth' });
    }
});

// Add smooth scrolling to all navigation buttons
document.querySelectorAll('.navbar button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.textContent.trim().toLowerCase();
        const targetSection = document.querySelector(`.${targetId}-section`);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});