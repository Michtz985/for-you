const conte = document.querySelector('#contenedor');
conte.style.transition = 'transition';

conte.addEventListener('mouseover' ,() =>{
  conte.style.transform = 'scale(1.2)';
  //conte.style.transform = 'perspective(500px) rotateY(20deg)';                   // se muevo de un lado
  conte.style.opacity = '1';


});

conte.addEventListener('mouseout', () =>{
    conte.style.transform = 'scale(1)';     
    //conte.style.transform = 'perspective(500px) rotateY(-20deg)';
     conte.style.opacity = '0.5';

});


const two = document.querySelector('#two');

two.style.transition = 'transform 0.3s ease, opacity 0.3s ease';

two.addEventListener('mouseover', () => {
    two.style.transform = 'scale(1.2)';
    two.style.opacity = '0.5';
});

two.addEventListener('mouseout', () => {
    two.style.transform = 'scale(1)';
    two.style.opacity = '1';
});
