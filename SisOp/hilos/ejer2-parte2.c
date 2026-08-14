#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
#include <time.h>

#define ROWS 5
#define COLS 5

int matriz[ROWS][COLS];
pthread_t threads[ROWS];

// Función para ordenar una fila de la matriz (algoritmo de selección)
void ordenarFila(int fila[]) {
    for (int i = 0; i < COLS - 1; i++) {
        for (int j = i + 1; j < COLS; j++) {
            if (fila[i] > fila[j]) {
                int temp = fila[i];
                fila[i] = fila[j];
                fila[j] = temp;
            }
        }
    }
}

// Función que ordena una fila y muestra la fila ordenada
void *ordenarYMostrarFila(void *arg) {
    int fila = *(int *)arg;
    ordenarFila(matriz[fila]);

    printf("Fila %d ordenada: ", fila);
    for (int j = 0; j < COLS; j++) {
        printf("%d ", matriz[fila][j]);
    }
    printf("\n");

    pthread_exit(NULL);
}

int main() {
    // Inicializa el generador de números aleatorios con una semilla
    srand(time(NULL));

    // Llena la matriz con valores aleatorios
    for (int i = 0; i < ROWS; i++) {
        for (int j = 0; j < COLS; j++) {
            matriz[i][j] = rand() % 100; // Valores aleatorios entre 0 y 99
        }
    }

    // Imprime la matriz sin ordenar
    printf("Matriz sin ordenar:\n");
    for (int i = 0; i < ROWS; i++) {
        for (int j = 0; j < COLS; j++) {
            printf("%d ", matriz[i][j]);
        }
        printf("\n");
    }

    // Crea los hilos para ordenar las filas
    for (int i = 0; i < ROWS; i++) {
        int *fila = malloc(sizeof(int));
        *fila = i;
        pthread_create(&threads[i], NULL, ordenarYMostrarFila, fila);
    }

    // Espera a que los hilos terminen
    for (int i = 0; i < ROWS; i++) {
        pthread_join(threads[i], NULL);
    }

    return 0;
}