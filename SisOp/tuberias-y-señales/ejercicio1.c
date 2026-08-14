#include <sys/wait.h>
#include <stdio.h>
#include <unistd.h>
#include <signal.h>
#include <stdlib.h>

int main(int argc, char *argv[])
{

    if (argc < 2)
    {
        printf("se deben ingresar mas argumentos\n");
        exit(1);
    }
    int fd[2];
    pipe(fd);

    signal(SIGTERM, SIG_IGN);
    signal(SIGINT, SIG_IGN);

    printf("El PID es: %d y el PPID es: %d\n", getpid(), getppid());

    if (fork() == 0)
    {
        close(fd[0]);               // cerramos extremo de lectura en hijo 1
        dup2(fd[1], STDOUT_FILENO); // realizamos la conexion con el siguiente proceso
        close(fd[1]);               // cerramos extremo de escritura en hijo 1
        execlp("ls", "ls", argv[2], NULL);
        exit(1);
    }
    else
    {
        close(fd[1]); // cerramos extremo de escritura en padre
        if (fork() == 0)
        {
            close(fd[1]);              // cerramos extremo de escritura en hijo 2
            dup2(fd[0], STDIN_FILENO); // realizamos la conexion con el proceso anterior
            close(fd[0]);              // cerramos extremo de lectura en hijo 2
            execlp("sort", "sort", "-u", NULL);
            execlp("ls", "ls", "-l", NULL);
            execlp("wc", "wc", NULL);
            exit(1);
        }
        close(fd[0]); // cerramos extremo de lectura en padre
    }

    // una vez cerradas todas las tuberias esperamos a que los hijos terminen

    wait(NULL);

    return 0;
}