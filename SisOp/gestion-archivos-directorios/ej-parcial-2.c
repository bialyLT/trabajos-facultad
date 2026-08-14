// Desarrolle un programa que reciba dos valores enteros:
// El programa debe:
// imprimir el directorio de trabajo actual
// crear la cantidad de archivos especificados por el primer valor entero, el nombre del archivo es n dat (donde n va de 1 a la cantidad especificada), todos los archivos con el tamaño especificado por el segundo valor entero (Los permisos sobre estos archivos son de lectura y escritura para el propietario y grupo del propietario)
// Luego de crear cada archivo cambie el propietario a root y el grupo a root (Recuerde el id de root).
// Ejemplo: /miprograma 2 5000
// Debe crear los archivos 1 dat y 2 dat cada uno con un tamaño de 5000 bytes, ambos deben quedar con propietano root (usuario y grupo).

#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <string.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <dirent.h>
#include <fcntl.h>

int main(int argc, char *argv[])
{
    if (argc < 3)
    {
        perror("Ingrese mas valores");
        exit(1);
    }
    else if (argc == 3)
    {
        printf("Directorio Actual: %s\n", getcwd(NULL, 0));
        int n = 1;
        while (n < (atoi(argv[1]) + 1))
        {
            char nombreArchivo[10];
            snprintf(nombreArchivo, sizeof(nombreArchivo), "%d.dat", n);
            int fd = creat(nombreArchivo, 666);
            truncate(nombreArchivo, atoi(argv[2]));
            n += 1;
            close(fd);
        }
    }
    else
    {
        perror("cantidad de argumentos invalida");
    }
    return 0;
}