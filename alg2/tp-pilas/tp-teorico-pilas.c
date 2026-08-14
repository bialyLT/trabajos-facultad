#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo{
    int num;
    struct Nodo* sig;
} *Nodo;

// funcion para saber si la pila esta vacia:

bool esVacia(Nodo P){
    return (P == NULL);
}

// funcion para crear un nodo:

Nodo crearNodo(int x){ 
    Nodo r;
    r = (Nodo) malloc(sizeof(Nodo));
    r->num = x;
    r->sig = NULL;
    return r;
}

// funcion para apilar:

void apilar(Nodo *pila, int x){
    Nodo r;
    if (pila != NULL){
        r = crearNodo(x); 
        r->sig = *pila; 
        *pila = r; 
    }
}

// funcion paraimprimir la pila

void mostrarPila(Nodo pila ){
    if (pila){
        printf("el valor es: %d\n", pila->num);
        mostrarPila(pila->sig );
    }
}

// funcion para desapilar

void desapilar(Nodo *p){
    int valor;
    if (esVacia(*p)){
        printf("esta vacia \n");
    }else{
        Nodo temp = *p;
        *p = (*p)->sig;
        valor = temp->num;
        free(temp);
        printf("%d se elimino correctamente \n", valor);
    }
}

int main() {
    Nodo p = NULL;
    int n, dato;
    printf("ingrese cuantos datos quiere tener su pila: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++){
        printf("ingres el dato (%d): ", i+1);
        scanf("%d", &dato);
        apilar(&p, dato);
    }
    printf("esta es la pila original: \n");
    mostrarPila(p);
    printf("desapilando... \n");
    printf("asi quedo la pila despues de desapilar un elemento: \n");
    if (!esVacia(p)){
        desapilar(&p);
    }
    mostrarPila(p);
    return 0;
}
