let a = 5; 
let b = 10; 
let c  = a+b; 


function sumaYPorcentaje (a, b ){

    let c = a +b; //15
    c = c * 10 /100; //1.5

    function multiplicaNumeros(a,b){//argumentos
  return a * b;//50 
    }
  
return c + multiplicaNumeros(a,b); 
//1.5+50
}


const numero1 = sumaYPorcentaje(5,10);
const numero2 = sumaYPorcentaje(5454,10);

console.log (numero1);
console.log (numero2);
console.log(sumaYPorcentaje(54,10));

