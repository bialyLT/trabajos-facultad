#include <mpi.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
 * Ejemplo intuitivo ("marketinero") de MPI: Distribución dinámica de tareas.
 * Escenario: El proceso 0 actúa como un coordinador que tiene una lista
 * de "tareas" (simuladas con pequeños trabajos artificiales). A medida
 * que los workers terminan una tarea, piden otra. Esto muestra:
 *   - Envío/recepción punto a punto.
 *   - Balance de carga (workers rápidos reciben más tareas).
 *   - Terminación controlada (mensaje especial de FIN).
 *
 * Mensajes:
 *   Etiqueta 1 -> Petición de tarea (worker -> master)
 *   Etiqueta 2 -> Envío de tarea (master -> worker)
 *   Etiqueta 3 -> Resultado parcial (worker -> master)
 *   Etiqueta 4 -> Señal de no hay más tareas (master -> worker)
 *
 * Ejecución:
 *   mpicc -o mpi_tareas src/mpi_tareas.c
 *   mpirun -np 5 ./mpi_tareas   (1 master + 4 workers)
 *
 * Explicación simple:
 *   "Tenemos un jefe (rank 0) con una pila de trabajos. Los empleados
 *    (otros ranks) levantan la mano para pedir uno, lo procesan y devuelven
 *    el resultado. Repetimos hasta que no quede nada y se les dice 'fin'."
 */

static void simular_trabajo(int tarea_id) {
    /* Simulación: consumir algo de tiempo proporcional al id (pero rápido). */
    volatile double x = 0.0;
    int iter = 5000 + (tarea_id % 5) * 2000;  // variar carga
    for (int i = 0; i < iter; ++i) {
        x += i * 0.000001;
    }
}

int main(int argc, char** argv) {
    MPI_Init(&argc, &argv);

    int world_size, world_rank;
    MPI_Comm_size(MPI_COMM_WORLD, &world_size);
    MPI_Comm_rank(MPI_COMM_WORLD, &world_rank);

    if (world_size < 2) {
        if (world_rank == 0) {
            fprintf(stderr, "Se requieren al menos 2 procesos (1 master + 1 worker)\n");
        }
        MPI_Finalize();
        return 1;
    }

    // Configuración de número de tareas (puede venir de argv)
    int total_tareas = 20;
    if (world_rank == 0 && argc > 1) {
        total_tareas = atoi(argv[1]);
        if (total_tareas <= 0) total_tareas = 20;
    }
    // Difundir por si se quiere que todos conozcan la cifra (opcional)
    MPI_Bcast(&total_tareas, 1, MPI_INT, 0, MPI_COMM_WORLD);

    if (world_rank == 0) {
        // MASTER / COORDINADOR
        int siguiente_tarea = 0;
        int tareas_enviadas = 0;
        int tareas_finalizadas = 0;
        // Arreglo para contabilizar cuántas tareas completó cada trabajador
        int *tareas_por_trabajador = (int*) calloc(world_size, sizeof(int));
        printf("[MASTER] Iniciando. Tareas totales: %d\n", total_tareas);

        while (tareas_finalizadas < total_tareas) {
            MPI_Status status;
            int worker_rank;
            int peticion;
            // Espera bloqueante de cualquier mensaje de petición o resultado
            MPI_Probe(MPI_ANY_SOURCE, MPI_ANY_TAG, MPI_COMM_WORLD, &status);
            worker_rank = status.MPI_SOURCE;

            if (status.MPI_TAG == 1) {
                // Petición de tarea
                MPI_Recv(&peticion, 1, MPI_INT, worker_rank, 1, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
                if (siguiente_tarea < total_tareas) {
                    int tarea_id = siguiente_tarea++;
                    MPI_Send(&tarea_id, 1, MPI_INT, worker_rank, 2, MPI_COMM_WORLD);
                    ++tareas_enviadas;
                    printf("[MASTER] Asigna tarea %d a trabajador %d (enviadas=%d)\n", tarea_id, worker_rank, tareas_enviadas);
                } else {
                    int fin = -1;
                    MPI_Send(&fin, 1, MPI_INT, worker_rank, 4, MPI_COMM_WORLD);
                }
            } else if (status.MPI_TAG == 3) {
                // Resultado parcial recibido
                int tarea_id;
                MPI_Recv(&tarea_id, 1, MPI_INT, worker_rank, 3, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
                ++tareas_finalizadas;
                ++tareas_por_trabajador[worker_rank];
                printf("[MASTER] Recibido resultado tarea %d de trabajador %d (finalizadas=%d/%d)\n",
                       tarea_id, worker_rank, tareas_finalizadas, total_tareas);
            } else {
                // Consumir cualquier otro mensaje inesperado
                int basura;
                MPI_Recv(&basura, 1, MPI_INT, worker_rank, status.MPI_TAG, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
            }
        }

        // Enviar señal de fin a todos (por si alguno planeaba pedir luego)
        for (int w = 1; w < world_size; ++w) {
            int fin = -1;
            MPI_Send(&fin, 1, MPI_INT, w, 4, MPI_COMM_WORLD);
        }

        printf("[MASTER] Todas las tareas completadas.\n");
        printf("[MASTER] Resumen de tareas por trabajador:\n");
        for (int w = 1; w < world_size; ++w) {
            printf("  Trabajador %d: %d tareas\n", w, tareas_por_trabajador[w]);
        }
        free(tareas_por_trabajador);
    } else {
        // WORKER
        while (1) {
            // Pedir una tarea
            int dummy = 1;
            MPI_Send(&dummy, 1, MPI_INT, 0, 1, MPI_COMM_WORLD); // etiqueta 1 = petición

            // Esperar asignación
            int tarea_id;
            MPI_Status status;
            MPI_Recv(&tarea_id, 1, MPI_INT, 0, MPI_ANY_TAG, MPI_COMM_WORLD, &status);

            if (status.MPI_TAG == 4 || tarea_id < 0) {
                // Señal de fin
                // printf("[WORKER %d] No hay más tareas. Fin.\n", world_rank);
                break;
            }

            // Simular procesamiento
            simular_trabajo(tarea_id);

            // Enviar resultado (aquí sólo reenviamos el id de la tarea)
            MPI_Send(&tarea_id, 1, MPI_INT, 0, 3, MPI_COMM_WORLD); // etiqueta 3 = resultado
        }
        // printf("[WORKER %d] Terminado.\n", world_rank);
    }

    MPI_Finalize();
    return 0;
}
