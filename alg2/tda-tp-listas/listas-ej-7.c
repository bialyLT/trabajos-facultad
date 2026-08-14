#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo{
    struct Nodo* anterior;
    int numero;
    struct Nodo* siguiente;
} *Nodo;

//definicion de la funcion para crear una lista:

Nodo crearLista(Nodo lista){
    lista = NULL;
    return lista;
}

//definicion de la funcion para saber si una lista esta vacia:

bool esVacia(Nodo lista){
    return (lista == NULL); 
}

//crear un nodo:

Nodo crearNodo(int valor){
    Nodo r;
    r = (Nodo) malloc(sizeof(Nodo));
    r->numero = valor;
    r->anterior = NULL;
    r->siguiente = NULL;
    return r;
}

//definicion de la funcion para agregar un elemento a la lista:

Nodo insertarFinal(Nodo *lista, int valor){
    Nodo new = crearNodo(valor);
    Nodo aux = *lista;
    if (*lista == NULL){
        *lista = new;
    }else{
        while (aux->siguiente != NULL){
            aux = aux->siguiente;
        }
        new->anterior = aux;
        aux->siguiente = new;
    }
    return aux;
}

//imprimir la lista 

void mostrarLista(Nodo lista) {
    if (lista){
        printf("el valor es: %d\n", lista->numero); 
        mostrarLista(lista->siguiente );
    }
}

//imprimir la lista de manera inversa

void mostrarInverso(Nodo lista){
    Nodo aux = lista;
    if (lista){
        while (aux->siguiente != NULL){
            aux = aux->siguiente;
        }
        while (aux->anterior != NULL){
            printf("el valor es: %d \n", aux->numero);
            aux = aux->anterior;
        }
        printf("el valor es: %d \n", aux->numero);
    }
}

int main() {

    Nodo l = NULL;
    int n,dato;
    esVacia(l) ? printf("la lista esta vacia\n") : printf("la lista no esta vacia\n");
    printf("ingrese cuantos numeros van a haber en la lista: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++){
        printf("ingrese el dato %d: \n", i+1);
        scanf("%d", &dato);
        insertarFinal(&l, dato);
    }
    printf("lista normal: \n");
    mostrarLista(l);
    printf("lista invertida: \n");
    mostrarInverso(l);
    return 0;
}