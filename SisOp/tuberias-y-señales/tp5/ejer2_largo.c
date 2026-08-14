// Realice un programa que reciba un valor entero (N) como parámetro. Se debe crear un proceso hijo
// que recibirá los valores de la tabla de multiplicar de N por parte del proceso padre. El proceso
// padre debe esperar por la finalización del proceso hijo. Use tuberías para implementar la
// comunicación entre el proceso padre y el proceso hijo.
// Consideraciones:
// - La tabla de multiplicar a realizar va desde el valor cero al valor diez.
#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>

#define READ_END 0
#define WRITE_END 1
int main()
{
    int fd[2];
    if ((pipe(fd)) == -1)
    {
        printf("la tuberia no pudo crearse correctamente\n");
        exit(1);
    }
    pid_t pid;
    if ((pid = fork()) == 0)
    {
        close(fd[WRITE_END]);
        int num;
        while (read(fd[READ_END], &num, sizeof(num)) > 0) // lee la tuberia
        {
            for (int i = 0; i <= 10; i++)
            {
                printf("%dx%d = %d\n", i, num, (i * num));
            }
        }
        close(fd[READ_END]);
    }
    else
    {
        if ((pid = fork()) == 0)
        {
            close(fd[READ_END]);
            int num;
            printf("ingrese un valor: ");
            scanf("%d", &num);
            write(fd[WRITE_END], &num, sizeof(num)); // escribe en la tuberia
            close(fd[WRITE_END]);
        }
        close(fd[READ_END]);
        close(fd[WRITE_END]);
    }
    wait(NULL);
    wait(NULL);
    return 0;
}
