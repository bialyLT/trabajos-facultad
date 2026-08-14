// Desarrolle un programa que reciba como máximo 2 parámetros, un valor
// numérico y opcionalmente un nombre de directorio. El programa debe cambiar al directorio
// especificado como parámetro (siempre que se especifique dicho valor) y realizar lo
// siguiente:
// ● Imprimir el directorio de trabajo.
// ● Eliminar los archivos regulares del directorio que tengan un tamaño mayor o igual al
// valor numérico especificado, se debe exceptuar al ejecutable del programa y
// archivos usados por el programa.
// ● El nombre de cada archivo eliminado se debe almacenar en un archivo control.txt .
// ● Sumar la cantidad de bytes de los archivos eliminados, imprimiendo el resultado al
// final para indicar la cantidad de espacio liberado (no se preocupe por hardlinks a un
// mismo archivo).
// ● Contar la cantidad de archivos que no sean regulares o directorios del directorio que
// está recorriendo, imprimiendo el resultado al final.
// Consideraciones:
// ● No puede usar system() o alguna función de la familia exec().
// Si se recibe una cantidad de parámetros no especificada por los requerimientos el
// programa debe mostrar un mensaje de error y terminar.


#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <string.h>
#include <dirent.h>

int main(int argc, char* argv[]){

    if (argc > 3)
    {
        printf("demasiados argumentos");
        exit(1);
    }else if (argc < 2)
    {
        printf("debe ingresar mas argumentos");
        exit(1);
    }

    if (argc == 3)
    {
        chdir(argv[2]);
        DIR *dir = opendir(".");
        struct dirent *entry;
        struct stat statbuf;
        long int suma = 0;
        int cant = 0;
        int i = 0;
        int fd;
        fd = creat("control.txt", S_IRUSR | S_IWUSR);
        open("control.txt", O_RDWR);
        while ((entry = readdir(dir)) != NULL )
        {
            stat(entry->d_name, &statbuf);
            printf("Archivo %d: %s\n", i+1, entry->d_name);
            if (S_ISREG(statbuf.st_mode) && (statbuf.st_size > atoi(argv[1])))
            {
                if(!(strstr(argv[0], entry->d_name))){
                    struct dirent *buffer = entry;
                    write(fd, &buffer->d_name, strlen(buffer->d_name));
                    suma += statbuf.st_size;
                    unlink(entry->d_name);
                }
            }
            if (!(S_ISREG(statbuf.st_mode) || S_ISDIR(statbuf.st_mode)))
            {
                cant++;
            }
            i++; 
        }
        close(fd);
        printf("la cantidad de bytes de los archivos eliminados es de: %ld\n", suma);
        printf("la cantidad de archivos que no son regulares ni directorios es de: %d\n", cant);
        closedir(dir);
    }
    return 0;
}