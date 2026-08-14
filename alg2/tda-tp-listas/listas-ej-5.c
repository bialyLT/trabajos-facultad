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

//crear un nodo:

Nodo crearNodo(int valor){
    Nodo r;
    r = (Nodo) malloc(sizeof(Nodo));
    r->numero = valor;
    r->siguiente = NULL;
    return r;
}

//definicion de la funcion para agregar un elemento a la lista:

void insertarFinal(Nodo *lista, int valor){
    Nodo new = crearNodo(valor);
    Nodo aux = *lista;
    if (*lista == NULL){
        *lista = new;
    }else{
        while (aux->siguiente != NULL){
            aux = aux->siguiente;
        }
        aux->siguiente = new;
    }
}

//imprimir la lista 

void mostrarLista(Nodo lista){
    if (lista){
        printf("el valor es: %d\n", lista->numero);
        mostrarLista(lista->siguiente ); 
    }
}

int main() {
    Nodo l = NULL;
    int n,dato;
    esVacia(l) ? printf("la lista esta vacia\n") : printf("la lista no esta vacia\n");
    printf("ingrese cuantos numeros van a haber en la lista: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++){
        printf("ingrese el dato %d: ", i+1);
        scanf("%d", &dato);
        insertarFinal(&l, dato);
    }
    mostrarLista(l);
    return 0;
}