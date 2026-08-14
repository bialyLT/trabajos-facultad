#include <conio.h>
#include <stdio.h>
#include <stdbool.h>
#include "TDA_vector.h"

int main() {

    int arr[3];

    for (int i = 0; i < 3; i++)
    {
        printf("ingrese el %d valor:", i);
        scanf("%d", &arr[i]);
    }

    printf("el promedio de los elementos que se encuentran en la posicion par es: %d \n", promedioPares(arr));

    printf("la cantidad de elementos negativos que hay en el array es de: %d \n", cantNegativos(arr));

    printf("el vector quedo ordenado de esta manera: \n");

    printVec(arr);
    


    return 0;

}
