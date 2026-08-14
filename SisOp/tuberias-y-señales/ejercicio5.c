#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>
#include <signal.h>
#include <string.h>

void childHandler(int signo)
{
    if (signo == SIGCHLD)
    {
        int status;
        pid_t pid;
        while ((pid = waitpid(-1, &status, WNOHANG)) > 0)
        {
            if (WIFEXITED(status))
            {
                printf("Proceso hijo %d terminó normalmente con estado %d\n", pid, WEXITSTATUS(status));
            }
            else if (WIFSIGNALED(status))
            {
                printf("Proceso hijo %d terminó debido a una señal con código %d\n", pid, WTERMSIG(status));
            }
        }
    }
}

int main(int argc, char *argv[])
{
    if (argc != 5)
    {
        fprintf(stderr, "Uso: %s directorio patrón comando\n", argv[0]);
        return 1;
    }

    signal(SIGCHLD, childHandler);
    signal(SIGUSR1, SIG_IGN);

    int pipefd[2];
    if (pipe(pipefd) == -1)
    {
        printf("Error al crear la tubería\n");
        exit(1);
    }

    pid_t find_pid, xargs_pid;

    if ((find_pid = fork()) == 0)
    {
        // Proceso hijo que ejecuta 'find'
        close(pipefd[0]);               // Cierra el extremo de lectura de la tubería
        dup2(pipefd[1], STDOUT_FILENO); // Redirige la salida estándar a la tubería
        close(pipefd[1]);
        execlp("find", "find", argv[1], "-name", argv[2], "-print", NULL);
        exit(1);
    }
    else
    {
        if ((xargs_pid = fork()) == 0)
        {
            // Proceso hijo que ejecuta 'xargs'
            close(pipefd[1]);              // Cierra el extremo de escritura de la tubería
            dup2(pipefd[0], STDIN_FILENO); // Redirige la entrada estándar desde la tubería
            close(pipefd[0]);
            execlp("xargs", "xargs", argv[3], argv[4], NULL);
            exit(1);
        }
        close(pipefd[0]);
        close(pipefd[1]);
    }

    printf("PID del proceso padre: %d\n", getpid());
    printf("PPID del proceso padre: %d\n", getppid());

    // Espera a que ambos hijos terminen
    wait(NULL);
    wait(NULL);

    return 0;
}