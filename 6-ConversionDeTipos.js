//ConversionDeTipos 

//Conversión implicita 
const edad = 39; 
const edadUsuario = "39";
const edadUsuario2 = "39a";

console.log (edad == edadUsuario); 
console.log (edad + edadUsuario); 
console.log (edad - edadUsuario);
console.log (edad.toString() + edadUsuario); 

//Conversión explicita 

console.log ("Conversión explicita"); 
console.log (edad + Number(edadUsuario)); 
console.log (String (edad) + edadUsuario); 

console.log (edad + Number(edadUsuario2)); 
console.log (100 + edad + Number(edadUsuario2));  