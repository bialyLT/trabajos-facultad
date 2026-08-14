#include <conio.h>
#include <stdio.h>
#include <stdbool.h>
#include "TDA_matematica.h"






int main() {

    int a,b;

    printf("ingrese un numero para calcular:");
    scanf("%d", &a);

    printf("ingrese un numero para calcular:");
    scanf("%d", &b);

    printf("el factorial de %d es: %d \n", a, fact(a));

    printf("%d elevado al cuadrado es: %d", a, cuadradoNum(a));

    return 0;

}

