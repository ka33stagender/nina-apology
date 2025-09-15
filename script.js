document.addEventListener('DOMContentLoaded', () => {
    const apologyBtn = document.getElementById('apologyBtn');
    const backgroundAudio = document.getElementById('backgroundAudio');
    const initialMessageSection = document.getElementById('initialMessageSection');
    const apologyTextInitial = document.getElementById('apologyTextInitial');
    const continueBtn = document.getElementById('continueBtn');
    const mainHeader = document.querySelector('.main-header');
    const contentWrapper = document.getElementById('contentWrapper');
    const typingElement = document.querySelector('.typing-effect');

    // Функция для создания случайных частиц
    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        document.querySelector('.particle-container').appendChild(particle);

        const size = Math.random() * 10 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${100 + Math.random() * 20}%`;
        particle.style.animationDuration = `${Math.random() * 8 + 5}s`;
        particle.style.animationDelay = `${Math.random() * 2}s`;
    }

    // Создаем частицы на заднем фоне
    for (let i = 0; i < 50; i++) {
        createParticle();
    }

    // Отключаем скролл, пока не будет нажата "Нажми, чтобы узнать самое важное..."
    document.body.style.overflowY = 'hidden';

    // Обработчик для первой кнопки
    apologyBtn.addEventListener('click', () => {
        backgroundAudio.play().catch(e => console.log("Ошибка воспроизведения аудио:", e));
        mainHeader.classList.add('hidden');
        initialMessageSection.classList.remove('hidden');
        initialMessageSection.classList.add('active');
        apologyTextInitial.classList.remove('hidden');
    });

    // Обработчик для кнопки "Продолжить"
    continueBtn.addEventListener('click', () => {
        initialMessageSection.classList.remove('active');
        initialMessageSection.classList.add('hidden');
        contentWrapper.classList.remove('hidden');
        contentWrapper.classList.add('active');
        document.body.style.overflowY = 'auto'; // Здесь я включил прокрутку обратно

        // Анимация печатания для заголовка
        if (typingElement) {
            const text = typingElement.textContent;
            typingElement.textContent = '';
            let i = 0;
            const typingSpeed = 70;

            function typeWriter() {
                if (i < text.length) {
                    typingElement.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, typingSpeed);
                } else {
                    typingElement.style.borderRight = 'none';
                }
            }
            typeWriter();
        }

        // Анимация фактов и фото при скролле
        const factItems = document.querySelectorAll('.fact-item');
        const photoItems = document.querySelectorAll('.photo-item');

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        factItems.forEach(item => {
            observer.observe(item);
        });
        photoItems.forEach(item => {
            observer.observe(item);
        });
    });
});