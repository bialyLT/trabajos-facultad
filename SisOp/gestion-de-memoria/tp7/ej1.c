#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[])
{

    if (argc < 2)
    {
        printf("ingrese al menos un numero\n");
        exit(1);
    }
    for (int i = 1; i < argc; i++)
    {
        if (atoi(argv[i]) != atof(argv[i]))
        {
            printf("el %d numero ingresado no es un entero, ingrese un numero entero por favor\n", i);
            exit(1);
        }
    }

    int *C, n, m, num;
    n = argc-1;

    C = malloc(n);

    for (int i = 0; i < n; i++)
    {
        C[i] = atoi(argv[i + 1]);
    }

    printf("ingrese una cantidad de numeros: \n");
    scanf("%d", &m);

    C = realloc(C, n + m);

    for (int i = n; i < n + m; i++)
    {
        scanf("%d", &num);
        C[i] = num;
    }

    printf("los numeros en memoria son: \n");

    for (int i = 0; i < n + m; i++)
    {
        printf("%d\n", C[i]);
    }

    //free(C);

    return 0;
}