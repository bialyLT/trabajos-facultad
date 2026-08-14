#include <stdio.h>
#include <stdlib.h>

struct Nodo
{
    int numero;
    struct Nodo* siguiente; 
};

struct Nodo *dato1;
struct Nodo *dato2;
struct Nodo *dato3;


struct Nodo* crearLista(int valor)
{
    struct Nodo* r;
    r = (struct Nodo*) malloc (sizeof(struct Nodo)); 
    r->numero = valor; 
    r->siguiente = NULL; 
    return r;
}


void insertaLista( struct Nodo **lista, int valor)
{

    struct Nodo* r;
    struct Nodo* actual;

    actual = *lista;

    if (actual){
        if (actual->numero < valor){
            insertaLista(&actual->siguiente,valor);
        }else{
            r = crearLista(valor); 
            r->siguiente = actual; 
            *lista = r; 
        }
    }else{
        r = crearLista(valor);
        *lista = r;
    }
}


void mostrarLista( struct Nodo *lista ) /* Muestra toda la lista, recursivo */
{
    if (lista) /* Si realmente hay lista */
    {

        printf("el valor es: %d\n", lista->numero); /* Escribe el valor */
        mostrarLista(lista->siguiente ); /* Y mira el siguiente */
    
    }
}



int main() {



struct Nodo* l; 

 l = crearLista(5);
 insertaLista(&l, 3); 
 insertaLista(&l, 2); 
 insertaLista(&l, 1); 
 insertaLista(&l, 7); 
 insertaLista(&l, 4);
 mostrarLista(l); 






    return 0;
}