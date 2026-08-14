# Ejemplo básico MPI (Message Passing Interface)

Este repositorio contiene un ejemplo mínimo en C que demuestra comunicación punto a punto (send/recv) entre procesos usando MPI.

## Archivos

- `src/mpi_tareas.c`: Código fuente del ejemplo.
- `Makefile`: Facilita compilación y ejecución.

## ¿Qué hace el programa?

Un coordinador (rank 0) tiene una lista de trabajos. Los trabajadores "rank > 0" piden uno, lo procesan y devuelven el resultado. Quien termina antes vuelve a pedir, logrando balance de carga automáticamente.

## Requisitos

### Opcion en WSL con Debian
1. Ingresar a tu consola de comandos de tu WSL de Debian (se puede instalar desde la microsoft store)
2. Dentro de Ubuntu instala OpenMPI:
   ```bash
   sudo apt update && sudo apt install -y build-essential openmpi-bin libopenmpi-dev
   ```
3. Compilar utilizando el comando creado en Makefile:
   ```bash
   make
   ```
4. Ejecutar el ejemplo con 5 trabajadores y 70 tareas:
   ```bash
   mpirun -np 4 ./mpi_tareas 70
   # si queres ejecutar mas de 4 trabajadores a la vez se requiere hacerlo de la siguiente manera:
   mpirun --oversubscribe -np 10 ./mpi_tareas 70
   ```

### Linux (OpenMPI o MPICH)
Instala dependencias:
```bash
# OpenMPI (Debian/Ubuntu)
sudo apt update && sudo apt install -y build-essential openmpi-bin libopenmpi-dev

# MPICH (alternativa)
sudo apt install -y mpich
```
Compila y ejecuta igual que arriba.

### ¿Qué demuestra el ejemplo?
- Envíos y recepciones (`MPI_Send` / `MPI_Recv`).
- Balance dinámico: workers rápidos hacen más.
- Control de fin: el master envía un mensaje especial cuando no quedan tareas.

### Ejemplo de salida simplificada
```
[MASTER] Iniciando. Tareas totales: 20
[MASTER] Asigna tarea 0 a worker 2
[MASTER] Asigna tarea 1 a worker 1
[MASTER] Asigna tarea 2 a worker 4
[MASTER] Recibido resultado tarea 0 de worker 2 (finalizadas=1/20)
...
[MASTER] Todas las tareas completadas.
[MASTER] Resumen de tareas por trabajador:
  Trabajador 1: 7 tareas
  Trabajador 2: 10 tareas
  Trabajador 3: 1 tareas
  Trabajador 4: 2 tareas
```

(El orden real y la cantidad de tareas asignadas puede variar.)

### Modificar número de tareas
Por defecto hay 20 internas en el código. Puedes pasar un número:
```bash
mpirun -np 5 ./mpi_tareas 50
```

## Ejemplo adicional: OpenMP (programación multi‑hebra)
Directorio: `openmp/`

Descripción rápida: "Paralelizamos el procesamiento de millones de números (normalización y cálculo de un score) repartiendo bucles entre los hilos de la CPU con OpenMP".

Cómo probar:
```bash
cd openmp
gcc -O2 -fopenmp -o omp_vector omp_vector.c -lm
OMP_NUM_THREADS=4 ./omp_vector 5000000
```
Incrementar hilos:
```bash
OMP_NUM_THREADS=8 ./omp_vector 5000000
```
Observa el tiempo reportado y compara.
