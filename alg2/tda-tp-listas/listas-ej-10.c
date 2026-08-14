#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

typedef struct Nodo{
    struct Word* nombre;
    struct Word* apellido;
    int dni;
    struct Nodo* siguiente;
} Nodo;

typedef struct Word{
    char letra;
    struct Word* siguiente;
} Word;

//definicion de la funcion para saber si una lista esta vacia:

bool esVacia(Nodo *lista){
    return (lista == NULL); 
}

//crear una palabra

Word* crearPalabra(char valor){
    Word* r;
    r = (Word*) malloc(sizeof(Word));
    r->letra = valor;
    r->siguiente = NULL;
    return r;
}

//crear un nodo:

Nodo* crearNodo(int num_dni, Word *nom, Word *ape){ 
    Nodo* r;
    r = (Nodo*) malloc(sizeof(Nodo));
    r->dni = num_dni;
    r->nombre = nom;
    r->apellido = ape;
    r->siguiente = NULL;
    return r;
}

//cargar una palabra

Word* insertarFinalLetra(Word **palabra, char w){
    Word* new = crearPalabra(w);
    Word* aux = *palabra;
    if (*palabra == NULL){
        *palabra = new;
    }else{
        while (aux->siguiente != NULL){
            aux = aux->siguiente;
        }
        aux->siguiente = new;
    }
    return aux;
}

//definicion de la funcion para agregar un elemento a la lista:

Nodo* insertarFinal(Nodo **lista, int valor, Word *nom, Word *ape){
    Nodo* new = crearNodo(valor, nom, ape);
    Nodo* aux = *lista;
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

void mostrarLista(Nodo *lista){
    if (lista){
        printf("\nel dni es: %d\n", lista->dni); 
        printf("el nombre es: ");
        mostrarPalabra(lista->nombre);
        printf("\nel apellido es: ");
        mostrarPalabra(lista->apellido);
        mostrarLista(lista->siguiente );
    }
}

//imprimir una palabra 

void mostrarPalabra(Word *lista){
    if (lista) {
        printf("%c", lista->letra); 
        mostrarPalabra(lista->siguiente );   
    }
}

//definicion de la funcion para eliminar un elemento 

void eliminarEl(Nodo **l, int el){
    if (esVacia(*l)){
        printf("esta vacia");
    }
        
    if ((*l)->dni == el) {
        Nodo* temp = *l;
        *l = (*l)->siguiente;
        free(temp);
        return;
    }
    Nodo* prev = *l;
    Nodo* curr = (*l)->siguiente;
    while (curr != NULL && curr->dni != el){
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

int main(){
    Nodo* l = NULL;
    int n, len_nom, len_ape, dni, dni_delete;
    char nombre[100];
    char apellido[100];
    esVacia(l) ? printf("la lista esta vacia\n") : printf("la lista no esta vacia\n");
    printf("ingrese cuantos clientes van a haber en la lista: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++){
        
        //cargar el dni

        printf("ingrese el dni %d: \n", i+1);
        scanf("%d", &dni);

        //cargar el nombre en formato de lista enlazada

        Word* list_nombre = NULL;
        printf("ingrese el nombre %d: \n", i+1);
        getchar();
        fgets(nombre, 100, stdin);
        len_nom = strlen(nombre);
        for (int j = 0; j < len_nom; j++){
            insertarFinalLetra(&list_nombre, nombre[j]);
        }

        //cargar el apellido en formato de lista enlazada
        
        Word* list_apellido = NULL;
        printf("ingrese el apellido %d: \n", i+1);
        fgets(apellido, 100, stdin);
        len_ape = strlen(apellido);
        for (int k = 0; k < len_ape; k++){
            insertarFinalLetra(&list_apellido, apellido[k]);
        }
        insertarFinal(&l, dni, list_nombre, list_apellido);
    }
    mostrarLista(l);
    printf("ingrese el dni de un cliente que quiera eliminar: ");
    scanf("%d", &dni_delete);
    eliminarEl(&l, dni_delete);
    mostrarLista(l);
    return 0;
}