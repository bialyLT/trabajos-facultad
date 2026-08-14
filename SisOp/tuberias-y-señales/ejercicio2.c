// 2) (Recuperatorio 2021) Desarrolle un programa que reciba un valor positivo y varios
// nombres de archivos como argumento.
// Por cada nombre de archivo debe realizar la ejecución del siguiente comando: 
// cat nombre_archivo | head -valor
// Consideraciones:
// ● Se debe validar que por lo menos se reciba un nombre de archivo.
// ● Se debe validar que el valor pasado como argumento no sea menor o igual a cero.
// ● Si no se cumplen las validaciones se debe mostrar un error y terminar el programa.
// ● No se puede usar system().
// ● Tenga en cuenta que la ejecución debe darse secuencialmente por cada archivo.
// ● Controle cómo va a manejar la tubería para procesar cada archivo.
// Ejemplo de ejecución: ./miprograma 10 data.txt system.dat

#include <stdio.h>
#include <signal.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>

int main(int argc, char *argv[])
{

    if (argc < 2)
    {
        printf("se deben ingresar mas argumentos\n");
        exit(1);
    }

    if (atoi(argv[1]) < 1)
    {
        printf("debes ingresar un valor mayor que cero\n");
        exit(1);
    }


    for (int i = 2; i < argc; i++)
    {
    
        pid_t proceso_hijo;
        int fd[2];
        pipe(fd);

        if ((proceso_hijo = fork()) == 0)
        {
            close(fd[0]);
            dup2(fd[1], STDOUT_FILENO);

            execlp("cat", "cat", argv[i], NULL);
            
            close(fd[1]);
            exit(1);
        }
        else
        {
            if ((proceso_hijo = fork()) == 0)
            {
                close(fd[1]);
                dup2(fd[0], STDIN_FILENO);
                execlp("head", "head", "-n", argv[1], NULL);
                
                close(fd[0]);
                exit(1);
            }
            close(fd[1]);
            close(fd[0]);
        }
    }
    for (int i = 0; i < (argc - 2); i++)
        wait(NULL);
    return 0;
}