# Makefile para ejemplos MPI (básico + distribución dinámica de tareas)
# Uso:
#   make                 -> compila todos los binarios
#   make run NP=4        -> ejecuta mpi_ejemplo con NP procesos
#   make run-tareas NP=5 -> ejecuta mpi_tareas (1 master + 4 workers)
#   make clean           -> elimina binarios

TARGETS=mpi_tareas
SRC_MPI_TAREAS=src/mpi_tareas.c

NP?=4

# Permite sobreescribir MPICC desde la línea de comandos: make MPICC=mpicc.openmpi
MPICC?=mpicc
MPIRUN?=mpirun

all: $(TARGETS)

mpi_tareas: $(SRC_MPI_TAREAS)
	$(MPICC) -O2 -Wall -o $@ $<

run-tareas: mpi_tareas
	$(MPIRUN) -np $(NP) ./mpi_tareas

clean:
	$(RM) $(TARGETS) *.o

.PHONY: all run run-tareas clean
	