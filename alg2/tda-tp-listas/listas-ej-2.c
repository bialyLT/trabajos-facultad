#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo{
    int numero;
    struct Nodo* siguiente; 
} *Nodo;

//definicion de la funcion para saber si una lista esta vacia:

bool esVacia(Nodo lista){
    return (lista == NULL); 
}

int main(){

    Nodo l = NULL;

    esVacia(l) ? printf("la lista esta vacia") : printf("la lista no esta vacia");

    return 0;

}