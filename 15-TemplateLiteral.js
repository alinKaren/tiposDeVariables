const nombre = 'Leonardo'; 
const paisNacimiento = 'Venezuela'; 
const paisDomicilio = 'Chile';
const deporteFavorito= 'fuchibol'; 

const texto = 'Mi nombre es: ' + nombre + 'nacimiento' + paisNacimiento+".\n"
+'Actualemente vivo en '+paisDomicilio + ".\n"
+'Mi deporte favorito es ' + deporteFavorito; 

console.log (texto);

const textoTemplate = `Mi nombre es ${nombre}, naci en  ${paisNacimiento}.
Actualmente vivo en ${paisDomicilio}.
Mi deporte favorito es ${deporteFavorito}`;
console.log('*******');
console.log(textoTemplate);


a = [];
b = 20;
c = true;
d = '';



console.log('***Tipos de datos***')
console.log(typeof(a)); 
console.log(typeof(b));
console.log(typeof(c));
console.log(typeof(d));
