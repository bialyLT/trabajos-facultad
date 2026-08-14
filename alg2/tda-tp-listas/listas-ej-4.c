#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo{
    int numero;
    struct Nodo* siguiente;
} *Nodo;

//definicion de la funcion para saber si una lista esta vacia:

bool esVacia(Nodo lista) {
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

void insertarPrincipio(Nodo *lista, int valor){
    Nodo r;
    if (lista != NULL){
        r = crearNodo(valor); 
        r->siguiente = *lista; 
        *lista = r; 
    }
}

//definicion de la funcion para saber si un elemento existe:

bool existeEl(Nodo l, int el){
    Nodo aux = l;
    if (el == aux->numero){
        return true;
    }else{
        existeEl(aux->siguiente, el);
        if (aux->siguiente == NULL){
            return false;
        }
    }
}

//definicion de la funcion para eliminar un elemento 

void eliminarEl(Nodo *l, int el){
    if (esVacia(*l)){
        printf("esta vacia");
    }
        
    if ((*l)->numero == el) {
        Nodo temp = *l;
        *l = (*l)->siguiente;
        free(temp);
        return;
    }
    Nodo prev = *l;
    Nodo curr = (*l)->siguiente;
    while (curr != NULL && curr->numero != el){
        prev = curr;
        curr = curr->siguiente;
    }

    if (curr != NULL){
        prev->siguiente = curr->siguiente;
        free(curr);
    }else{
        printf("no existe el elemento \n");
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
     Nodo *l = NULL;
    int n, dato, el;
    esVacia(l) ? printf("la lista esta vacia\n") : printf("la lista no esta vacia\n");
    printf("ingrese cuantos numeros van a haber en la lista: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++){
        printf("ingrese el dato %d: ", i+1);
        scanf("%d", &dato);
        insertarPrincipio(&l, dato);
    }
    mostrarLista(l);
    printf("ingrese el elemento para eliminar: \n");
    scanf("%d", &el);
    if (esVacia(l)){
        printf("\nla lista esta vacia");
    }else{
        eliminarEl(&l, el);   
    }
    mostrarLista(l);
    return 0;
}