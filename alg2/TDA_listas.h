#include <stdio.h>
#include <stdbool.h>

//declaracion de las funciones:


struct Nodo* crearLista(int valor);
bool estaVacia(struct Nodo *lista);




//definicion de las funciones:


//funcion para crear una lista:

struct Nodo* crearLista(int valor)
{
    struct Nodo* r;
    r = (struct Nodo*) malloc (sizeof(struct Nodo)); 
    r->numero = valor; 
    r->siguiente = NULL; 
    return r;
}

//funcion para saber si una lista esta vacia o no:

bool estaVacia(struct Nodo *lista)
{
    if (*lista = NULL)
    {
        return true;
    }
    
}
