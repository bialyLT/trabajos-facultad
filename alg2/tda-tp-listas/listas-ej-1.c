#include <stdio.h>

//declaracion del tipo de dato: 

typedef struct Nodo{
    int numero;
    struct Nodo* siguiente; 

} *Nodo;

//definicion de la funcion para crear una lista:

Nodo crearLista(Nodo lista){
    lista = NULL;
    return lista;
}

int main() {

    //definimos el puntero para la lista:

    Nodo l;

    //creamos la lista

    l = crearLista(l);

    return 0;
}