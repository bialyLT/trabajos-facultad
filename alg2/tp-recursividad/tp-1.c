#include <stdio.h>
#include <stdlib.h>


void binaryFunction(int x){
    if (x > 1){
        binaryFunction(x/2);
    }
    x%2==0 ? printf("0") : printf("1");
}

int sumatoria(int x){
    if (x >= 1){
        return(sumatoria(x-1) + x);
    }
    else {
        return 0;
    }
}


int main() {    
    int x;
    scanf("%d", &x);
    printf("este es el numero transformado a binario: \n");
    binaryFunction(x);
    printf("\nesta es la sumatoria de los primeros %d numeros enteros positivos: \n", x);
    printf("%d",sumatoria(x));
    return 0;
}