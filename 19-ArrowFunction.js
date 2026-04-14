//Ejemplo de expresión de función anomina que se le asocia a una variable 
 const multiplicaNumeros = function (a, b, c){
    const resultado=  a * b * c; 
        return resultado; 
 }
 console.log(multiplicaNumeros(1,2,3));

 //Arrow Function - funciones de flecha
 const multiplicaNumerosFuncionesFlecha= (a,b,c) =>{
    const resultado=  a * b * c; 
        return resultado; 
 }
//Arrow Function - funciones de flecha
  const multiplicaNumerosFuncionFlecha= (a,b,c) => a * b * c; 
     
 const potencia = numero =>numero*numero; 
 