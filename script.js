const API_ENDPOINT = 'https://dmj3umw2si.execute-api.us-east-1.amazonaws.com/prod'; // <-- Replace this!

document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    // --- START HONEYPOT CHANGE ---
    const hp_field = document.getElementById('hp_field').value; 
    // --- END HONEYPOT CHANGE ---
    const responseMessage = document.getElementById('responseMessage');

    responseMessage.textContent = 'Sending...';

    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // --- START PAYLOAD CHANGE ---
            body: JSON.stringify({ name, email, message, hp_field }), 
            // --- END PAYLOAD CHANGE ---
        });

        const data = await response.json();

        if (response.ok) {
            responseMessage.textContent = '✅ Message sent successfully!';
            document.getElementById('contactForm').reset();
        } else {
            responseMessage.textContent = `❌ Error: ${data.message || 'Something went wrong.'}`;
        }
    } catch (error) {
        console.error('Fetch error:', error);
        responseMessage.textContent = '❌ Network error. Please try again.';
    }
});