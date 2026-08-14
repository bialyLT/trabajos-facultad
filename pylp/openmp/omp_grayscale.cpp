#include <opencv2/opencv.hpp>
#include <omp.h>
#include <iostream>
#include <string>

// Conversión manual a escala de grises paralelizada con OpenMP.
// Fórmula aproximada: gray = 0.299*R + 0.587*G + 0.114*B
// Cada hilo procesa un bloque de filas y reporta su rango.

int main(int argc, char** argv) {
    std::string path = (argc > 1) ? argv[1] : "input.jpg";
    std::cout << "[INFO] Cargando imagen: " << path << std::endl;

    cv::Mat img = cv::imread(path, cv::IMREAD_COLOR);
    if (img.empty()) {
        std::cerr << "[ERROR] No se pudo abrir la imagen. Asegúrate de que existe." << std::endl;
        return 1;
    }

    cv::Mat gray(img.rows, img.cols, CV_8UC1);

    int rows = img.rows;
    int cols = img.cols;

    double t0 = omp_get_wtime();

    // Paralelizamos por filas: cada hilo toma un bloque contiguo.
    #pragma omp parallel
    {
        int num_threads = omp_get_num_threads();
        int tid = omp_get_thread_num();

        int chunk = (rows + num_threads - 1) / num_threads; // techo
        int start = tid * chunk;
        int end = std::min(start + chunk, rows);

        if (start >= end) {
            // Hilo extra sin trabajo (si num_threads > rows)
        } else {
            for (int r = start; r < end; ++r) {
                const cv::Vec3b* src_row = img.ptr<cv::Vec3b>(r);
                unsigned char* dst_row = gray.ptr<unsigned char>(r);
                for (int c = 0; c < cols; ++c) {
                    unsigned char b = src_row[c][0];
                    unsigned char g = src_row[c][1];
                    unsigned char rch = src_row[c][2];
                    float gval = 0.299f * rch + 0.587f * g + 0.114f * b;
                    dst_row[c] = static_cast<unsigned char>(gval);
                }
            }
            #pragma omp critical
            std::cout << "[THREAD] Hilo " << tid << " procesó filas " << start << "-" << (end - 1) << std::endl;
        }
    }

    double t1 = omp_get_wtime();
    std::cout << "[TIMING] Tiempo total paralelo: " << (t1 - t0) << " s" << std::endl;

    // Mostrar (si el entorno tiene soporte de ventanas)
    try {
        cv::imshow("Original", img);
        cv::imshow("Gris", gray);
        cv::waitKey(1); // pequeña pausa
    } catch (...) {
        std::cout << "[INFO] Entorno sin soporte de ventana; omitiendo imshow." << std::endl;
    }

    std::string outName = "output_gray.png";
    if (cv::imwrite(outName, gray)) {
        std::cout << "[INFO] Guardado: " << outName << std::endl;
    } else {
        std::cout << "[WARN] No se pudo guardar la salida." << std::endl;
    }

    return 0;
}
