// Implemente el siguiente comando usando tuberías sin nombre: ls -l | grep ^d | wc -l
#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <sys/types.h>

#define READ_END 0
#define WRITE_END 1

int main()
{
    int fd1[2], fd2[2];
    if ((pipe(fd1)) == -1)
    {
        printf("la tuberia 1 no pudo crearse correctamente\n");
        exit(1);
    }
    if ((pipe(fd2)) == -1)
    {
        printf("la tuberia 2 no pudo crearse correctamente\n");
        exit(1);
    }
    pid_t pid;
    if ((pid = fork()) == -1)
    {
        printf("no se pudo crear el hijo correctamente");
        exit(1);
    }
    else if (pid == 0)
    {
        // hijo 1 proceso escritor

        close(fd1[READ_END]);
        dup2(fd1[WRITE_END], STDOUT_FILENO);
        close(fd1[WRITE_END]);
        execlp("ls", "ls", "-l", NULL);
        exit(1);
    }
    else
    {
        close(fd1[WRITE_END]);

        if ((pid = fork()) == -1)
        {
            printf("error al crear el hijo 2");
            exit(1);
        }
        else if (pid == 0)
        {
            // hijo 2 proceso lector y escritor

            close(fd1[WRITE_END]);
            close(fd2[READ_END]);
            dup2(fd1[READ_END], STDIN_FILENO);
            dup2(fd2[WRITE_END], STDOUT_FILENO);
            close(fd1[READ_END]);
            close(fd2[WRITE_END]);

            execlp("grep", "grep", "^d", NULL);
            exit(1);
        }
        else
        {
            close(fd1[READ_END]);
            close(fd2[WRITE_END]);
            
            if ((pid = fork()) == -1)
            {
                printf("error al crear el hijo 3");
                exit(1);
            }
            else if (pid == 0)
            {
                // hijo 3

                close(fd2[WRITE_END]);
                dup2(fd2[READ_END], STDIN_FILENO);
                close(fd2[READ_END]);
                execlp("wc", "wc", "-l", NULL);
                exit(1);
            }

            close(fd2[READ_END]);
        }
    }
        wait(NULL);
        wait(NULL);
        wait(NULL);
        return 0;
}