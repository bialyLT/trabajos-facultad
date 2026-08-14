#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>

#define ROWS 5
#define COLS 5

int matriz[ROWS][COLS];
int resultados[ROWS];
pthread_t threads[ROWS];

// Función que suma una fila de la matriz y almacena el resultado en resultados
void *sumarFila(void *arg) {
    int fila = *(int *)arg;
    int suma = 0;

    for (int j = 0; j < COLS; j++) {
        suma += matriz[fila][j];
    }

    resultados[fila] = suma;
    pthread_exit(NULL);
}

int main() {
    // Llena la matriz con valores (puedes modificarla según tus necesidades)
    for (int i = 0; i < ROWS; i++) {
        for (int j = 0; j < COLS; j++) {
            matriz[i][j] = i * COLS + j;
        }
    }

    // Crea los hilos
    for (int i = 0; i < ROWS; i++) {
        int *fila = malloc(sizeof(int));
        *fila = i;
        pthread_create(&threads[i], NULL, sumarFila, fila);
    }

    // Espera a que los hilos terminen
    for (int i = 0; i < ROWS; i++) {
        pthread_join(threads[i], NULL);
    }

    // Calcula la suma total de todas las filas
    int sumaTotal = 0;
    for (int i = 0; i < ROWS; i++) {
        sumaTotal += resultados[i];
    }

    // Muestra el resultado
    printf("Suma total de todas las filas: %d\n", sumaTotal);

    return 0;
}