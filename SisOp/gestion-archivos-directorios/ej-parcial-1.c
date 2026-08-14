// Desarrolle un programa que puede recibir dos argumentos, los mismos corresponden a
// s o ns: para especificar si se deben mostrar información del usuario y grupo propietario de un archivo (Argumento obligatorio).
// el nombre de un directorio a recorrer (Argumento opcional).
// Se deben realizar las siguientes acciones:
// Si se especifica un directorio, se debe cambiar a dicho directorio.
// Mostrar el directorio de trabajo.
// Mostrar el nombre de cada directorio, si se especifica u, mostrar el nombre de usuario y grupo propietario del directorio
// Eliminar todos los archivos de tipo soft-link del directorio.
// Contabilizar y mostrar al final el total de bytes de los directorios.
// Consideraciones:
// No se puede usar system(), ni ninguna función de la familia exec().
// Se debe validar que el argumento obligatorio seasons y que se pasen correctamente la cantidad de argumentos.
// Ejemplo de invocación: /programa1 s./data
// Donde
// s indica que se debe mostrar información de usuario y grupo de cada directorio
// data el directorio a cambiar y recorrer

#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <fcntl.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <string.h>
#include <dirent.h>

int main(int argc, char *argv[])
{

    int i, bDir = 0;
    if (argc < 2)
    {
        printf("debe ingresar al menos un argumento mas\n");
        exit(1);
    }
    else if (argc == 3)
    {
        chdir(argv[2]);
        char cwd[1024];
        getcwd(cwd, sizeof(cwd));
        printf("El directorio actual es: %s\n", cwd);

        DIR *dir = opendir(".");
        struct dirent *entry;

        while ((entry = readdir(dir)) != NULL)
        {
            struct stat bufstat;
            lstat(entry->d_name, &bufstat);
            if (S_ISDIR(bufstat.st_mode))
            {
                printf("Directorio %d: %s\n", i + 1, entry->d_name);
                i++;
                if (strcmp(argv[1], "u") == 0)
                {
                    printf("aca se mostraria el nombre de usuario y grupo propietario de %s\n", entry->d_name);
                }
                bDir += bufstat.st_size;
            }
            if (S_ISLNK(bufstat.st_mode))
            {
                if(unlink(entry->d_name) == -1){
                    printf("error al eliminar el enlace simbolico");
                }
            }
        }
        printf("el total de bytes de los directorios es: %d\n", bDir);
        closedir(dir);
    }
    else
        printf("cantidad de argumentos invalida\n");
        exit(1);
    return 0;
}