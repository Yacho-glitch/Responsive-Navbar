document.querySelector('button').addEventListener('click', () => {
    const secondSection = document.querySelector('.secondSection');
    secondSection.classList.toggle('active');

    if (secondSection.classList.contains('active')) {
        secondSection.innerHTML = `  
                                    <a href="#">Home</a>
                                    <a href="#">About</a>
                                    <a href="#">Projects</a>
                                    <a href="#">Contact</a>
                                  `
    } else {
        secondSection.innerHTML = '';
    }
    
})