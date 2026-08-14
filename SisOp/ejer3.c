#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
    // Limpiar el entorno actual
    clearenv();

    // Iterar sobre los argumentos de línea de comandos y agregar definiciones de entorno
    for (int i = 1; i < argc; i++) {
        char *arg = argv[i];
        char *equal_sign = strchr(arg, '=');
        
        if (equal_sign != NULL) {
            // Separar el argumento en nombre y valor
            *equal_sign = '\0';
            char *name = arg;
            char *value = equal_sign + 1;

            // Agregar la definición de entorno usando putenv
            char *env_definition = malloc(strlen(name) + strlen(value) + 2);
            sprintf(env_definition, "%s=%s", name, value);
            putenv(env_definition);
        }
    }

    // Imprimir la lista de entorno actual
    extern char **environ;
    for (char **env = environ; *env != NULL; env++) {
        printf("%s\n", *env);
    }

    return 0;
}