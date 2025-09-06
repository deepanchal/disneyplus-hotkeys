(function () {
    'use strict';

    function clickShadowButton(customElementSelector, buttonSelector = 'button') {
        const customElement = document.querySelector(customElementSelector);
        if (customElement && customElement.shadowRoot) {
            const button = customElement.shadowRoot.querySelector(buttonSelector);
            if (button) {
                button.click();
                return true;
            }
        }
        return false;
    }

    function showControlsTemporarily() {
        const overlay = document.querySelector('.overlay.overlay__controls');
        if (overlay && overlay.classList.contains('overlay__controls--visually-hide')) {
            overlay.classList.remove('overlay__controls--visually-hide');
            overlay.classList.add('overlay__controls--visually-show');

            setTimeout(() => {
                if (overlay.classList.contains('overlay__controls--visually-show')) {
                    overlay.classList.remove('overlay__controls--visually-show');
                    overlay.classList.add('overlay__controls--visually-hide');
                }
            }, 3000);
        }
    }

    function handleKeyPress(event) {
        if (event.target.tagName === 'INPUT' ||
            event.target.tagName === 'TEXTAREA' ||
            event.target.isContentEditable) {
            return;
        }

        switch (event.code) {
            case 'Space':
            case 'KeyK':
                event.preventDefault();
                showControlsTemporarily();
                clickShadowButton('toggle-play-pause', 'button.control');
                break;

            case 'ArrowLeft':
            case 'KeyJ':
                event.preventDefault();
                showControlsTemporarily();
                clickShadowButton('quick-rewind', 'button.control');
                break;

            case 'ArrowRight':
            case 'KeyL':
                event.preventDefault();
                showControlsTemporarily();
                clickShadowButton('quick-fast-forward', 'button.control');
                break;

            case 'KeyM':
                event.preventDefault();
                showControlsTemporarily();
                clickShadowButton('toggle-mute-button', 'button.control');
                break;

            case 'KeyF':
                event.preventDefault();
                showControlsTemporarily();
                clickShadowButton('toggle-fullscreen-button', 'button.control');
                break;

            case 'KeyR':
            case 'Digit0':
                event.preventDefault();
                showControlsTemporarily();
                clickShadowButton('restart-playback', 'button.control');
                break;
        }
    }

    function init() {
        document.addEventListener('keydown', handleKeyPress);
        console.log('Disney Plus keyboard controls loaded');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
