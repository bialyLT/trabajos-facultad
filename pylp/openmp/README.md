## Ejemplo OpenMP: Conversión de imagen a escala de grises en paralelo

Este ejemplo muestra cómo acelerar un paso típico de un pipeline de visión computacional: convertir una imagen a escala de grises aprovechando múltiples hilos.

### Flujo
1. Carga una imagen (ruta pasada como argumento o `input.jpg`).
2. Muestra (si hay soporte gráfico) la imagen original.
3. Divide la imagen en bloques de filas y cada hilo procesa un bloque convirtiendo a gris.
4. Loggea en consola: `Hilo X procesó filas i–j`.
5. Muestra y/o guarda el resultado (`output_gray.png`).

### Dependencias
- OpenMP (incluido normalmente con GCC/Clang al usar `-fopenmp`).
- OpenCV (>=4). En Debian/Ubuntu:
```bash
sudo apt update
sudo apt install -y libopencv-dev pkg-config build-essential
```

### Compilación
Dentro de `openmp/`:
```bash
make        # usa pkg-config opencv4
```
O manual:
```bash
g++ -O2 -fopenmp omp_grayscale.cpp -o omp_grayscale $(pkg-config --cflags --libs opencv4)
```

### Ejecución
```bash
./omp_grayscale imagen.jpg
```
Si no pasas argumento intenta `input.jpg`.

Forzar número de hilos:
```bash
OMP_NUM_THREADS=8 ./omp_grayscale imagen.jpg
```

### Salida esperada (fragmento)
```
[INFO] Cargando imagen: imagen.jpg
[THREAD] Hilo 2 procesó filas 200-399
[THREAD] Hilo 3 procesó filas 400-599
...
[INFO] Guardado: output_gray.png
```

### Nota sobre display
Si tu entorno no soporta ventanas (ej. WSL sin X server), igualmente se guarda el archivo.


### Limpieza
```bash
make clean
```

