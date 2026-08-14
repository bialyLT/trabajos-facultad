#include <conio.h>
#include <stdio.h>
#include <stdbool.h>
#include "TDA_matematica.h"

int main() {

    int a,b;

    printf("ingrese un numero para calcular:");
    scanf("%d", &a);

    printf("ingrese un numero para calcular: ");
    scanf("%d", &b);

    esMayor(a,b);
    
    esPar(a);

    printf("la superficie de %d x %d es: %d m2", a, b, superficieRect(a,b));

    return 0;

}