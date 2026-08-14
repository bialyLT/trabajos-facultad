// Desarrolle un programa que reciba como máximo 2 parámetros, un valor
// numérico y opcionalmente un nombre de directorio. El programa debe cambiar al directorio
// especificado como parámetro (siempre que se especifique dicho valor) y realizar lo
// siguiente:
// ● Imprimir el directorio de trabajo.
// ● Imprimir los archivos regulares que tengan un numero de hard-links mayor o igual al
// valor numérico especificado.
// ● Verificar si un directorio (no considerar “.” y “..”) puede ser eliminado (implemente
// una función para esto). (*)
// ● Eliminar todos los enlaces simbólicos.
// ● Sumar la cantidad de bytes de los archivos FIFO, imprimiendo el resultado al final.
// (*) La función a implementar debe tener el siguiente formato de cabecera rmdir_control(char
// * nombre), y debe retornar -1 en caso de que no se pueda eliminar el directorio y 1 en caso
// que si pueda eliminarse.

#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/types.h>