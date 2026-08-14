#include <conio.h>
#include <stdio.h>
#include <stdbool.h>

int multiplica(int A, int B);
int suma(int A, int B);
int resta(int A, int B);
int fact(int n);
int cuadradoNum(int n);
bool sonIguales(int a, int b);
int esMayor(int a, int b);
int esPar(int a);
int superficieRect(int a, int b);



int multiplica(int A, int B)
{
    return(A*B);
}

int suma(int A, int B)
{
    return(A+B);
}

int resta(int A, int B)
{
    return(A-B);
}

int fact(int n)
{

    if (n==1)
    {
        return 1;
    }
    else
    {
        return n * fact(n-1);
    }

}

int cuadradoNum(int n)
{

    return n * n;

}

bool sonIguales(int a, int b)
{

    if (a == b)
    {
       printf("los numeros ingresados son iguales \n");
    }

}

int esMayor(int a, int b)
{

    if (a > b)
    {
        printf("%d es mayor que %d \n", a, b);
    }
    else
    {
        if (a < b)
        {
           printf("%d es mayor que %d \n", b, a);
        } else
        {
            sonIguales(a,b);
        }
        
    }

}

int esPar(int a)
{

    if (a % 2 == 0)
    {
        printf("%d es par \n", a);
    } else
    {
        printf("%d no es par \n", a);
    }

}

int superficieRect(int a, int b)
{
    return a * b;
}
