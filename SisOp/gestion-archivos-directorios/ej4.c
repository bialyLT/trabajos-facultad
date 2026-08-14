// Desarrolle un programa que reciba como parámetro opcional un
// directorio a recorrer y realice las siguientes acciones:
// ● Si se especifica el directorio a recorrer, cambie el directorio de trabajo a dicho
// directorio. - Imprima el nombre del directorio que va a recorrer.
// ● Cuente e imprima la cantidad de archivos regulares existentes.
// ● Cuente e imprima la cantidad de directorios existentes.
// ● Trunque los archivos regulares a 1024 bytes.
// ● Elimine los archivos de tipo FIFO.
// ● Elimine los directorios y en caso de no ser posible indicarlo por pantalla.
// Consideraciones:
// ● Si no se indica un directorio, se debe recorrer el directorio actual del proceso. - Si se
// indica un directorio y no se puede cambiar a dicho directorio mostrar un mensaje de
// error y terminar.
// ● El programa debe validar la cantidad de parámetros recibidos, si la cantidad de
// parámetros no es acorde a lo solicitado en el enunciado, debe mostrar un mensaje
// de error y finalizar.
// ● No se permite la utilización de la llamada al sistema system().
#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/stat.h>
#include <sys/types.h>
#include <dirent.h>
#include <fcntl.h>
#include <string.h>
int main(int argc, char* argv[]){

    if (argc == 2)
    {
        chdir(argv[1]);
    }else if (argc < 2)
    {
        char cwd[1000];
        getcwd(cwd, sizeof(cwd));
        printf("La ruta actual es: %s\n", cwd);
        DIR *dir = opendir(".");
        struct dirent *entry;
        struct stat statbuf;
        int cantidadReg = 0;
        int cantidadDir = 0;
        while ((entry = readdir(dir)) != NULL)
        {
            stat(entry->d_name, &statbuf);
            if (S_ISREG(statbuf.st_mode))
            {
                cantidadReg++;
                if (strcmp(argv[0], entry->d_name))
                {
                    truncate(entry->d_name, 1024);
                }
            }
            if (S_ISDIR(statbuf.st_mode))
            {
                cantidadDir++;
                if ((unlink(entry->d_name)) != 0)
                {
                    printf("no se pudo eliminar el directorio\n");
                }
            }          
            if (S_ISFIFO(statbuf.st_mode))
            {
                unlink(entry->d_name);
            }
            
        } 
        printf("la cantidad de archivos regulares es: %d\n", cantidadReg);
        printf("la cantidad de directorios es: %d\n", cantidadDir);
        closedir(dir);
    } else
    {
        printf("se ingreso una cantidad invalida de argumentos\n");
    }
    
    return 0;
}
