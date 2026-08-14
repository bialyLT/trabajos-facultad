// 3) (Parcial 2022) Desarrolle un programa que reciba como argumentos un programa a
// ejecutar y un valor de tiempo.
// El programa debe imprimir la variable de entorno HOME y ejecutar por diez veces el
// programa recibido, esperando entre cada ejecución el valor de tiempo recibido. El resultado
// de la ejecución de cada programa debe almacenarse en una tubería sin nombre, el padre
// una vez que terminan todos sus hijos debe imprimir el contenido de la tubería.
// Considere que:
// ● Si no se recibe los argumentos necesarios debe mostrar un mensaje de error y
// finalizar.
// ● No se puede usar system().
// Ejemplo de ejecución: miprograma ls 10

#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>

#define READ_END 0    
#define WRITE_END 1

int main(int argc, char* argv[]){

    if (argc != 3){
        printf("no se ingresó los argumentos necesarios");
        exit(1);
    }
    pid_t pr;
    int fd[2], tiempo = atoi(argv[2]);
    char buffer[1024];
    pipe(fd);
    char* home = getenv("HOME");

    if (home)
        printf("La variable de entorno HOME es: %s\n", home);
    
    
    for (int i = 0; i <= 10; i++)
    {
        if ((pr = fork()) == 0){
            close(fd[READ_END]);
            dup2(fd[WRITE_END], STDOUT_FILENO);
            close(fd[WRITE_END]);
            execlp(argv[1], argv[1], NULL);
            exit(1);
        }else{
            close(fd[WRITE_END]);
            sleep(tiempo);
        }
    }

    while ((read(fd[READ_END], &buffer, sizeof(buffer))) > 0 )
    {
        printf("%s\n", buffer);
    }
    close(fd[READ_END]);
    for (int i = 0; i < 10; i++) {
        wait(NULL);
    }
    return 0;
}