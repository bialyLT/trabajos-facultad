// dada una funcion que recibe un archivo y un directorio 
// definir si el archivo se encuentra en el directorio 
// y devolver la cantidad de enlaces duro que tiene el archivo o -1 si hay un error

#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <string.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <dirent.h>

int hl_link(char *archivo, char *directorio)
{
    int cantLinks = 0;
    // abrimos el directorio
    DIR *dir = opendir(directorio);
    struct stat buf;
    struct dirent *entry;
    // recorremos el directorio
    while ((entry = readdir(dir)) != NULL)
    {
        // comparamos el archivo ingresado con cada archivo del directorio
        if (strcmp(archivo, entry->d_name) == 0)
        {
            // creamos una estructura stat de cada archivo y guardamos en buf
            lstat(entry->d_name, &buf);
            // st_nlink nos devuelve la cantidad de hard links de un archivo
            cantLinks = buf.st_nlink;
            // cerramos el directorio
            closedir(dir);
          return cantLinks;
        }
    }
    // cerramos el directorio
    closedir(dir);
    // si llegamos hasta aca es prque no se encontro el archivo
    return -1;
}

int main(int argc, char* argv[]){
    return 0;
}


