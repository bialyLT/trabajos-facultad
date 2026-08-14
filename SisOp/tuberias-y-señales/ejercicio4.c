// 4) (Parcial 2022) Deben desarrollar un programa que reciba una cantidad variable de
// programas a ejecutar donde el proceso padre debe ignorar SIGUSR1 y SIGUSR2, imprimir
// su PID, PPID y crear un proceso hijo para que ejecute el programa definido por cada
// argumento recibido. Una vez creados los hijos debe esperar un minuto y luego enviar
// SIGKILL a cada hijo. Luego debe imprimir como van finalizando sus hijos usando las
// macros (Indicar forma de finalización y valor de señal o de retorno según corresponda).
// Considere que:
// ● La ejecución de los hijos debe ser concurrente.
// ● Para guardar los hijos puede crear un arreglo de acuerdo a la cantidad de
// argumentos del programa -1.
// ● Si no se recibe por lo menos un programa a ejecutar debe mostrar un mensaje de
// error y finalizar.
// ● No se puede usar system().
// Ejemplo de ejecución: miprograma ls mousepad ps


#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <signal.h>
#include <sys/wait.h>


int main(int argc, char* argv[]){

    signal(SIGUSR1, )





    return 0;
}