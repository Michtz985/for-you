const two = document.querySelector('#two');

two.style.transition = 'transition';

two.addEventListener('mouseover', () => {
    two.style.transform = 'scale(1.2)';
    two.style.opacity = '1';
});

two.addEventListener('mouseout', () => {
    two.style.transform = 'scale(1)';
    two.style.opacity = '0.5';
});


