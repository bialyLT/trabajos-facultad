



#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <string.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <dirent.h>


void borrar(char *directorio){
    DIR *dir = opendir(directorio);
    struct stat buf;
    struct dirent *entry;

    for (entry = readdir(dir); entry != NULL; entry = readdir(dir))
    {
        if (strcmp(entry->d_name, "a.out") == 0)
        {
            unlink(entry->d_name);
        }
        stat(entry->d_name, &buf);
        printf("%s %lu", entry->d_name, buf.st_nlink);
    }
    closedir(dir);
}

int main(int argc, char *argv[]){
    return 0;
}