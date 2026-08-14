#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

typedef struct Nodo{
    char letra;
    struct Nodo* siguiente;
} *Nodo;

//definicion de la funcion para saber si una lista esta vacia:

bool esVacia(Nodo lista) {
    return (lista == NULL); 
}

//crear un nodo:

Nodo crearNodo(char valor){
    Nodo r;
    r = (Nodo) malloc(sizeof(Nodo));
    r->letra = valor;
    r->siguiente = NULL;
    return r;
}

//definicion de la funcion para agregar un elemento a la lista:

Nodo insertarFinal(Nodo *lista, char w){
    Nodo new = crearNodo(w);
    Nodo aux = *lista;
    if (*lista == NULL){
        *lista = new;
    }else{
        while (aux->siguiente != NULL){
            aux = aux->siguiente;
        }
        aux->siguiente = new;
    }
    return aux;
}

//imprimir la lista 

void mostrarLista(Nodo lista){
    if (lista) {
        printf("el valor es: %c\n", lista->letra); 
        mostrarLista(lista->siguiente);     
    }
}

int main() {
    Nodo l = NULL;
    char word[100];
    esVacia(l) ? printf("la lista esta vacia\n") : printf("la lista no esta vacia\n");
    printf("ingrese una palabra: \n");
    fgets(word, 100, stdin); 
    int len = strlen(word);
    for (int i = 0; i < len-1; i++){
        insertarFinal(&l, word[i]);
    }
    mostrarLista(l);
    return 0;
}