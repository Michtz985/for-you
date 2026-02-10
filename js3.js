const two = document.querySelector('#dos');

two.style.transition = 'transition';

two.addEventListener('mouseover', () => {
    two.style.transform = 'scale(1.2)';
    two.style.opacity = '1';
});

two.addEventListener('mouseout', () => {
    two.style.transform = 'scale(1)';
    two.style.opacity = '0.5';
});

const boton = document.querySelector('#boton');
const contenedor = document.querySelector('#dos');

boton.addEventListener('mouseenter', () => {
    const maxX = contenedor.clientWidth - boton.offsetWidth;              //clientwingth ancho del contenedor 
    const maxY = contenedor.clientHeight - boton.offsetHeight;            //offsetheight ancho del boton
                                                                          // maxY , maxX para que no se salga del contenedor
    const x = Math.random() * maxX;                                       //genera un numero random en X
    const y = Math.random() * maxY;                                       //genera un numero random en Y

    boton.style.left = `${x}px`;                                          // mueve el botn en X
    boton.style.top = `${y}px`;

    boton.style.transform = 'perspective(500px) rotateY(20deg)';
});

boton.addEventListener('mouseleave', () => {
    boton.style.transform = 'perspective(500px) rotateY(0deg)';
});

// top → movimiento vertical suave
//  left → movimiento horizontal suave
// transform → rotación 3D fluida

//ease = empieza lento → acelera → frena suave.


two.addEventListener('touchstart', agrandar);
two.addEventListener('touchend', normal);

const moverBoton = () => {
    const maxX = two.clientWidth - boton.offsetWidth;
    const maxY = two.clientHeight - boton.offsetHeight;

   const x = Math.random() * (maxX * 0.8);
   const y = Math.random() * (maxY * 0.8);


    boton.style.left = `${x}px`;
    boton.style.top = `${y}px`;
    boton.style.transform = 'perspective(500px) rotateY(20deg)';
};

boton.addEventListener('mouseenter', moverBoton);
boton.addEventListener('touchstart', moverBoton);

boton.addEventListener('mouseleave', () => {
    boton.style.transform = 'perspective(500px) rotateY(0deg)';
});

boton.addEventListener('touchend', () => {
    boton.style.transform = 'perspective(500px) rotateY(0deg)';
});