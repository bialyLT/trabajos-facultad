#include <conio.h>
#include <stdio.h>
#include <stdbool.h>

int promedioPares(int arr[]);
int cantNegativos(int arr[]);
void encontrarValor(int arr[], valor);



int promedioPares(int arr[])
{

    int suma = 0;
    int contador = 0;

    for (int i = 0; i < sizeof(arr); i++)
    {


        if (i % 2 == 0)
        {

            suma += arr[i];
            contador += 1;

        }

    }
    return suma / contador;


}

int cantNegativos(int arr[])
{

    int suma = 0;


    for (int i = 0; i <= sizeof(arr); i++)
    {

        if (arr[i] < 0)
        {

            suma += 1;

        }

    }
    return suma;

}

void printVec(int arr[])
{
    for (int i = 0; i < sizeof(arr); i++)
    {

        if (arr[i] < 0)
        {
    
            printf("%d \n", arr[i]);

        }
        
    }

}

void encontrarValor(int arr[],int valor)
{
    for (int i = 0; i < sizeof(arr); i++)
    {
        if (valor == arr[i])
        {

            printf("se encontro el valor");
        
        } 
        else
        {
        
            printf("no se encontro el valor");
        
        }
        
        
    }
    
}
