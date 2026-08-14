// Implemente el siguiente comando usando tuberías con nombre: pstree | wc -l 

#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <sys/types.h>

int main() {

    pid_t pid;

    int status;

    if ((pid = fork()) == -1)
    {
        printf("hola");
        return 1;
    }
    


    if (pid == 0)
    {
        int i = 0;
        while ((i <= 10) && ((i % 2) == 0))
        {
            printf("%d\n", i);
            i++;
        }
    }else
    {
        int i = 0;
        while ((i < 10) && (i % 2 == 1))
        {
            printf("%d\n", i);
            i++;
        }

        

        if (WIFEXITED(status))
        {
            printf("El hijo %d ha terminado con codigo de salida: %d\n", getpid(), WEXITSTATUS(status));
        }
    }
    
    
    
    




    return 0;
}