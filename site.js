// Implementación nueva del control de giro observado en la web pública.
(() => {
    const object = document.querySelector('.object');
    const toggle = document.querySelector('.rotation');
    if (!object || !toggle) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const setPaused = (paused) => {
        object.classList.toggle('is-paused', paused);
        object.classList.toggle('motion-requested', !paused);
        toggle.textContent = paused ? 'Reanudar giro' : 'Pausar giro';
    };

    setPaused(reducedMotion.matches);
    toggle.addEventListener('click', () => {
        setPaused(!object.classList.contains('is-paused'));
    });
    reducedMotion.addEventListener('change', (event) => {
        setPaused(event.matches);
    });
})();
