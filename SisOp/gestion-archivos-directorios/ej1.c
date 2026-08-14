// (Recuperatorio 2017) Escriba un programa que recibe un parámetro obligatorio y dos
// parámetros opcionales. El parámetro obligatorio es una palabra y los opcionales son un
// directorio y la letra “e”. Si se recibe el parámetro de directorio el proceso debe cambiar su
// directorio de trabajo a dicho directorio y si no puede realizarse esto debe terminar. El
// programa luego debe imprimir el directorio de trabajo actual y todos los ficheros o directorios
// contenidos en el mismo (sin entrar en subdirectorios) que contengan la palabra pasada
// como parámetro al programa. Aparte de lo indicado el programa debe imprimir la cantidad
// de bytes ocupados por dichos ficheros o directorios agrupándolos en “Archivos Regulares”,
// “Directorios” y “Otros Archivos” (no se preocupe si hay hard-links a un mismo archivo).
// Si se especifica el tercer parámetro debe eliminar los archivos que no sean archivos
// regulares o directorios que contengan la palabra pasada como parámetro 