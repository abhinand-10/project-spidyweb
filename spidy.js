function scrollSlider(button, direction) {
    const container = button.parentElement.querySelector('.media-grid');
    const scrollAmount = container.clientWidth * 0.8; 
    container.scrollBy({
        left: scrollAmount * direction,
        behavior: 'smooth'
    });
}