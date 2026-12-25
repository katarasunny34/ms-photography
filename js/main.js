        // Set dynamic year
        document.getElementById('year').textContent = new Date().getFullYear();

        // About & Gear Interactive Tabs
        function switchTab(tabName) {
            document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.add('hidden'));
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            const activePanel = document.getElementById('tab-' + tabName);
            const activeBtn = document.getElementById('tab-btn-' + tabName);
            if (activePanel && activeBtn) {
                activePanel.classList.remove('hidden');
                activeBtn.classList.add('active');
            }
        }

        // Fade-in Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));