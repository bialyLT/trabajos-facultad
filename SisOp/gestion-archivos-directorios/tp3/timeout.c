// implemente una utilidad denominada timeout que se puede utlilizar para finalizar cualquier programa 
// que se ejecute durante mas tiempo que un periodo de tiempo establecido. la utilidad debe tomar la cantidad de segundos
// despues de los cuales finaliza el programa como primer argumento de la linea de comando seguido del programa que el usuario desea ejecutar.
// si el programa excedio el tiempo de espera dado aparecera el mensaje se agoto el tiempo de lo contario se debe imprimir ok
// considere que el resultado de la ejecucion del programa que el usuario quiere ejecutar se debe almacenar
// en una tuberia sin nombre la utilidad desarrollada si no se excede el tiempo debe imprimir el contenido de dicha tuberia 
// para manejar el programa a ejectar pasado como argumento no se puede

#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>
#include <sys/types.h>
#include <signal.h>

#define READ_END 0
#define WRITE_END 1

pid_t pid;

void handlerSig(){

    kill(pid, SIGTERM);
    printf("termino el tiempo\n");
}


int main(int argc, char* argv[]){

    if (argc < 3)
    {
        perror("Ingrese mas argumentos\n");
        exit(1);
    }else if (argc == 3) 
    {
        if (signal(14, &handlerSig) == SIG_ERR)
        {
            printf("error al ejecutar signal");   
        }
        alarm(atoi(argv[1]));
        int fd[2];
        pipe(fd);
        int status;

        if ((pid = fork())== 0)
        {
            close(fd[WRITE_END]);
            dup2(fd[READ_END], STDIN_FILENO);
            sleep(5);
            close(fd[READ_END]);
            execlp("cat", "cat", argv[2], NULL);
            exit(1);
        }else
        {

            close(fd[READ_END]);
            dup2(fd[WRITE_END], STDOUT_FILENO);
            close(fd[WRITE_END]);
            wait(&status);
            if (WIFEXITED(status))
            {
                printf("OK\n");
            }        
        }
    }else
    {
        perror("Cantidad invalida de argumentos");
    }
    return 0;
}