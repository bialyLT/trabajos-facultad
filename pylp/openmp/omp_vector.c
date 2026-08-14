#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <omp.h>

/*
 * Ejemplo OpenMP "marketinero": Acelerando el procesado de un gran vector.
 * Escenario: Tenemos un array enorme de "métricas" simuladas y queremos:
 *   1) Calcular su norma (raíz de la suma de cuadrados).
 *   2) Normalizar el vector (cada elemento / norma).
 *   3) Calcular un score agregado (suma ponderada simulada) en paralelo.
 *
 * Esto muestra:
 *   - #pragma omp parallel for para paralelizar bucles.
 *   - Reducciones (reduction) para sumar sin condiciones de carrera.
 *   - Uso de omp_get_wtime() para medir speedup.
 *
 * Explicación narrativa:
 *   "Tenemos un dataset gigante (millones de números). En lugar de que un solo
 *    hilo calcule todo secuencialmente, repartimos las iteraciones entre varios
 *    hilos para terminar antes. Cada hilo procesa un fragmento y OpenMP combina
 *    los resultados parciales de forma segura." 
 *
 * Compilación (gcc / clang):
 *   gcc -O2 -fopenmp -o omp_vector omp_vector.c -lm
 *
 * Ejecución (ejemplo):
 *   OMP_NUM_THREADS=4 ./omp_vector 5000000
 *   (o export OMP_NUM_THREADS=8 para probar más hilos)
 *
 * Parámetro opcional:
 *   argv[1] = tamaño del vector (default 10 millones)
 */

int main(int argc, char** argv) {
    long n = 10000000L; // 10 millones por defecto
    if (argc > 1) {
        long temp = atol(argv[1]);
        if (temp > 0) n = temp;
    }

    printf("[INFO] Tamaño del vector: %ld\n", n);

    double t0 = omp_get_wtime();

    // Reservamos memoria
    float *data = (float*) malloc(sizeof(float) * n);
    if (!data) {
        fprintf(stderr, "Error reservando memoria\n");
        return 1;
    }

    // Inicialización paralela (ej: señales simuladas)
    #pragma omp parallel for schedule(static)
    for (long i = 0; i < n; ++i) {
        data[i] = (float)( (i % 1000) * 0.001f );
    }

    // 1) Calcular suma de cuadrados (reducción)
    double sum_sq = 0.0;
    #pragma omp parallel for reduction(+:sum_sq) schedule(static)
    for (long i = 0; i < n; ++i) {
        double v = data[i];
        sum_sq += v * v;
    }
    double norm = sqrt(sum_sq);

    // Evitar división por cero
    if (norm == 0.0) norm = 1.0;

    // 2) Normalizar
    #pragma omp parallel for schedule(static)
    for (long i = 0; i < n; ++i) {
        data[i] = (float)(data[i] / norm);
    }

    // 3) Calcular un score agregado simulando una métrica global
    double score = 0.0;
    #pragma omp parallel for reduction(+:score) schedule(static)
    for (long i = 0; i < n; ++i) {
        // Ejemplo: sumar pesos no lineales
        score += data[i] * (0.5 + 0.5 * sin(i * 0.0001));
    }

    double t1 = omp_get_wtime();

    // Muestra primeros valores para verificar
    printf("[RESULT] norm=%.6f score=%.6f\n", norm, score);
    printf("[TIMING] Tiempo total: %.3f s | Hilos usados (runtime): %d\n", (t1 - t0), omp_get_max_threads());

    /* Nota: Para comparar, podrías desactivar OpenMP compilando sin -fopenmp
     * o forzando OMP_NUM_THREADS=1 para ver el tiempo secuencial. */

    free(data);
    return 0;
}
