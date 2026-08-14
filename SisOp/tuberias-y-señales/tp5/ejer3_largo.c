// Implemente el siguiente comando usando tuberías sin nombre: pstree | wc -l 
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
    if ((pid = fork() == 0)){
        close(fd[READ_END]);
        dup2(fd[WRITE_END], STDOUT_FILENO);
        printf("estamos en el hijo 1");
        execlp("pstree", "pstree", NULL);
        close(fd[WRITE_END]);
        exit(1);
    } else{
        if ((pid = fork()) == 0){
            close(fd[WRITE_END]);
            dup2(fd[READ_END], STDIN_FILENO);
            printf("estamos en el hijo 2");
            execlp("wc", "wc", "-l", NULL);
            close(fd[READ_END]);
            exit(1);
        }
        close(fd[READ_END]);
        close(fd[WRITE_END]);
    }
    wait(NULL);
    wait(NULL);
    return 0;
}
