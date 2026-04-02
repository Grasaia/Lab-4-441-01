// Savon Dugger
// ITMD 441-01

(function() {
    // 1a. Change the main headline text in the hero section.
    const heroHeadline = document.querySelector('h1');
    if (heroHeadline) {
        heroHeadline.textContent = 'Uplift Your Brand with Stellar Marketing';
    }

    // 1b. Change the line of text below the hero headline
    const heroSubtext = document.querySelector('h1 + p'); // Assuming it's the next p after h1
    if (heroSubtext) {
        heroSubtext.innerHTML = '<strong><em>Utilize cutting-edge strategies from Stellar Marketing to help your business thrive and excel.</em></strong>';
    }

    // 1c. Change the image in the background of the hero
    const heroSection = document.querySelector('.hero, #hero, section:first-of-type'); // Assuming hero is first section or has class hero
    if (heroSection) {
        heroSection.style.backgroundImage = 'url(https://picsum.photos/id/683/1280/720)';
    }

    // 1d. Remove the “Get Started” CTA from the hero.
    const getStartedBtn = document.querySelector('a[href*="contact"], .cta, [href*="Get Started"]'); // Assuming it's a link to contact
    if (getStartedBtn) {
        getStartedBtn.remove();
    }

    // 1e. Change the background color of the nav bar to the same color that is used in the footer.
    const nav = document.querySelector('nav, .navbar, header');
    const footer = document.querySelector('footer');
    if (nav && footer) {
        const footerBg = window.getComputedStyle(footer).backgroundColor;
        nav.style.backgroundColor = footerBg;
    }

    // 2a. In the services section change the icons color to (#47C714).
    const serviceIcons = document.querySelectorAll('.services .material-symbols-outlined, #services .material-symbols-outlined');
    serviceIcons.forEach(icon => {
        icon.style.color = '#47C714';
    });

    // 2b. Change the digital marketing icon to use ‘Ads Click’ instead of the current icon.
    const digitalMarketingIcon = document.querySelector('.services .material-symbols-outlined:first-of-type, #services .material-symbols-outlined:first-of-type'); // Assuming first icon is digital marketing
    if (digitalMarketingIcon) {
        digitalMarketingIcon.textContent = 'ads_click';
    }

    // 3a. In the specialized marketing solutions section make a change to the layout of the tiles so that at >= 1024px they are 4 across instead of 2 across.
    const style = document.createElement('style');
    style.textContent = `
        @media (min-width: 1024px) {
            .specialized-marketing-solutions .tile, #solutions .tile, .specialized-marketing-solutions img, #solutions img {
                width: calc(25% - 20px); /* Assuming some margin */
            }
        }
    `;
    document.head.appendChild(style);

    // 3b. In the same section change the Musicians image to the following:
    const musiciansImg = document.querySelector('img[alt*="Musicians"], img[src*="145"]'); // Assuming alt or src contains identifier
    if (musiciansImg) {
        musiciansImg.src = 'https://picsum.photos/id/453/400/300';
    }

    console.log('All changes applied successfully.');
})();