#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo{
    int numero;
    struct Nodo* siguiente;
} *Nodo;

bool esVacia(Nodo pila);
Nodo crearNodo(int valor);
Nodo apilar(Nodo *pila, int valor);
int desapilar(Nodo *p);

//definicion de la funcion para saber si una pila esta vacia:

bool esVacia(Nodo pila){
    return (pila == NULL); 
}

//crear un nodo:

Nodo crearNodo(int valor){
    Nodo r;
    r = (Nodo) malloc(sizeof(Nodo));
    r->numero = valor;
    r->siguiente = NULL;
    return r;
}

//definicion de la funcion para agregar un elemento a la pila:

Nodo apilar(Nodo *pila, int valor){
    Nodo new = crearNodo(valor);
    Nodo aux = *pila;
    if (*pila == NULL){
        *pila = new;
    }else{
        *pila = new;
        (*pila)->siguiente = aux;
    }
    return aux;
}

// funcion para desapilar

int desapilar(Nodo *pila){
    int valor;
    if (esVacia(*pila)){
        printf("esta vacia \n");
    }else{
        Nodo temp = *pila;
        *pila = (*pila)->siguiente;
        valor = temp->numero;
        free(temp);
    }
    return valor;
}