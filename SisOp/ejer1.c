// Escriba un programa que reciba una cantidad variable de nombres de archivo desde la línea de comandos. Por cada nombre de archivo el programa debe crear un proceso hijo que: 
// Imprima su PGID, PPID, PID y el nombre del archivo; y 
// Use una de las funciones de la familia exec() para ejecutar: wc -l nombre_de_archivo.
#include <sys/types.h>
#include <unistd.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>

int main(int argc, char *argv[]) {

    for (int i = 0; i < argc; i++)
    {
        pid_t pid = fork();
        // controlar que el proceso hijo se cree correctamente
        if (pid == -1)
        {
            printf("error al crear el proceso hijo\n");
            return 1;
        }

        // si el proceso hijo se creo correctamente entraria a esta condicion
        if (pid == 0)
        {
            // mostramos por pantalla: ID del grupo de procesos, id del proceso padre, id del proceso hijo y el nombre del archivo en la iteracion 'i'
            printf("PGID: %d\nPPID: %d\nPID: %d\nNombre del archivo: %s\n", getpgrp(), getppid(), getpid(), argv[i]);

            //realizamos la ejecucion del comando wc que nos muestra la cantidad de lineas que tiene el archivo y la palabra que se encuentre en la iteracion 'i'
            execlp("wc", "wc", "-l", argv[i], NULL);

            //en el caso de que falle la funcion execlp()
            exit(1);
        } else //ejecucion del proceso padre
        {
            int status;
            // esperamos a que se ejecute el proceso hijo
            waitpid(pid, &status, 0);

            // si finalizo la ejecucion correctamente, damos aviso por consola
            if (WIFEXITED(status))
                printf("el proceso %d ha finalizado correctamente\n", pid);  
        }
    }
    


}