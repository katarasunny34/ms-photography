        // Gallery Filter
        function filterGallery(category, btnElement) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            btnElement.classList.add('active');
            document.querySelectorAll('.gallery-item').forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        }

                // Lightbox Modal
        function openLightbox(src, title, caption) {
            document.getElementById('lightbox-img').src = src;
            document.getElementById('lightbox-title').innerHTML = title;
            document.getElementById('lightbox-caption').textContent = caption;
            document.getElementById('lightbox').classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
        function closeLightbox(event, force = false) {
            if (force || event.target.id === 'lightbox') {
                document.getElementById('lightbox').classList.add('hidden');
                document.body.style.overflow = '';
            }
        }
