#include <conio.h>
#include <stdio.h>
#include <stdbool.h>
#include "TDA_vector.h"

int main() {

    int v, my_arr[3], my_arr2[3];

    printf("ingrese un valor");
    scanf("%d", &v);
    
    for (int i = 0; i < 3; i++)
    {
        printf("ingrese el %d valor:", i);
        scanf("%d", &arr[i]);
    }

    encontrarValor(my_arr, v);

    return 0;

}