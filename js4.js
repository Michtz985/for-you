const contenedores = document.querySelectorAll(
  '#contenedoruno, #contenedordos, #contenedortres, #contenedorcuatro'
);

contenedores.forEach(contenedor => {
    const texto = contenedor.querySelector('.texto');

    // guardamos la imagen original
    const imagenOriginal = getComputedStyle(contenedor).backgroundImage;

    contenedor.addEventListener('click', () => {
        // mostrar texto
        contenedor.style.backgroundImage = 'none';
        texto.style.display = 'block';

        // volver al inicio después de 4 segundos
        setTimeout(() => {
            contenedor.style.backgroundImage = imagenOriginal;
            texto.style.display = 'none';
        }, 6000); //  = 6segundos
    });
});

let bloqueado = false;

contenedor.addEventListener('click', () => {
    if (bloqueado) return;
    bloqueado = true;

    contenedor.style.backgroundImage = 'none';
    texto.style.display = 'block';

    setTimeout(() => {
        contenedor.style.backgroundImage = imagenOriginal;
        texto.style.display = 'none';
        bloqueado = false;
    }, 3000);   
});


