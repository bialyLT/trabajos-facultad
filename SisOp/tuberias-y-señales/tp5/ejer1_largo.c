// Desarrolle un programa que solicite al usuario 10 valores enteros. Por cada valor ingresado se debe
// obtener la cantidad de números enteros positivos menores al valor ingresado divisibles por 4. Al
// final el programa debe imprimir cada valor ingresado y la cantidad de números divisibles por 4
// existentes. El programa debe aprovechar los tiempos de E/S para calcular lo solicitado,
// implemente el ejercicio mediante tuberías sin nombre.

#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>

#define READ_END 0
#define WRITE_END 1

int main()
{
    int fd[2];
    if (pipe(fd) == -1){
        printf("error al crear la tuberia");
        exit(1);
    }
    pid_t pid;
    if ((pid = fork()) == 0)
    {
        close(fd[WRITE_END]);
        int valor;
        while ((read(fd[READ_END], &valor, sizeof(valor))) > 0)
        {
            int total = 0;
            printf("el valor es: %d\n", valor);
            for (int i = (valor - 1); i >= 4; i--)
            {
                if (i % 4 == 0)
                    total++;
            }
            printf("La cantidad de numeros divisibles por 4 antes del %d son: %d\n", valor, total);
        }
        close(fd[READ_END]);
        exit(1);
    }
    else
    {
        close(fd[READ_END]);
        if ((pid = fork()) == 0)
        {
            close(fd[READ_END]);
            for (int i = 0; i < 10; i++)
            {
                int valor;
                printf("ingrese un valor: ");
                scanf("%d", &valor);
                write(fd[WRITE_END], &valor, sizeof(valor));
            }
            close(fd[WRITE_END]);
            exit(1);
        }
        close(fd[WRITE_END]);
    }
    wait(NULL);
    return 0;
}