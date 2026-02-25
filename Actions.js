console.log("Hola, mundo");

class Persona{
    constructor(nombre, edad) {
        this.nombre = nombre;
     this.edad = edad; 
}

    saludar(){
        console.log('Hola, mi nombre es' + this.nombre + ' y tengo ' + this.edad + ' años.');
    }
        
}
const personal = new Persona('Juan',30);
personal.saludar();
