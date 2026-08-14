# Makefile OpenMP + OpenCV (conversión a escala de grises)
# Uso:
#   make                  -> compila omp_grayscale
#   make run IMG=imagen.jpg T=8 -> ejecuta con IMG y T hilos (OMP_NUM_THREADS)
#   make clean             -> elimina binario

CXX?=g++
CXXFLAGS=-O2 -Wall -fopenmp $(shell pkg-config --cflags opencv4)
LDFLAGS=$(shell pkg-config --libs opencv4)
TARGET=omp_grayscale
SRC=omp_grayscale.cpp

IMG?=input.jpg
T?=4

all: $(TARGET)

$(TARGET): $(SRC)
	$(CXX) $(CXXFLAGS) -o $@ $< $(LDFLAGS)

run: $(TARGET)
	OMP_NUM_THREADS=$(T) ./$(TARGET) $(IMG)

clean:
	$(RM) $(TARGET) *.o

.PHONY: all run clean
