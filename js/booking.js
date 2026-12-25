        // Booking Form Submission
        document.getElementById('booking-form').addEventListener('submit', function(e) {
            e.preventDefault();
            document.getElementById('toast-modal').classList.remove('hidden');
            this.reset();
        });