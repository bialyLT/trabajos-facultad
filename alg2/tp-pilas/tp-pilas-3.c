#include "tda-pilas.h"

//3era version del codigo

// funcion para copiar una pila

void copiarPila(Nodo *pila1, Nodo *pila2){
    while (!esVacia(*pila1)){
        apilar(&(*pila2), desapilar(&(*pila1)));
    }
}

// imprimir la pila

void mostrarPila(Nodo pila){
    Nodo aux = pila;
    if (!esVacia(aux))
    {
        printf("%d\n", aux->numero);
        mostrarPila(pila->siguiente);
    }   
    
}

int main() {
    Nodo p = NULL;
    Nodo p2 = NULL;
    int n;
    esVacia(p) ? printf("la pila esta vacia\n") : printf("la pila no esta vacia\n");
    printf("ingrese un valor distinto de 0: ");
    scanf("%d", &n);
    while (n != 0){
        apilar(&p, n);
        printf("para terminar ingrese el 0 \n");
        if (n != 0){
            printf("ingrese otro valor: ");
            scanf("%d", &n);
        }
    }

    printf("pila original: \n");

    mostrarPila(p);

    printf("pila invertida: \n");
    
    copiarPila(&p, &p2);
    mostrarPila(p2);
    return 0;
}