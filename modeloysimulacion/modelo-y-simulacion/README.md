# G02 - 2025 MS - Método Analítico

# Números Pseudoaleatorios

Este repositorio contiene la implementación de distintos algoritmos para la generación de números **pseudoaleatorios**. El objetivo del proyecto es estudiar, analizar y comparar diversos métodos para generar secuencias numéricas que aparenten aleatoriedad utilizando procedimientos determinísticos.

## 📌 Objetivos

- Implementar generadores de números pseudoaleatorios.
- Evaluar la calidad de los números generados mediante tests.
- Comparar el rendimiento y distribución de diferentes algoritmos.
- Aplicar los generadores en simulaciones o aplicaciones prácticas.

## ⚙️ Tecnologías y Lenguaje

- Lenguaje de programación: `Python`
- Herramientas: GitLab, Django, SQLite3, Bootstrap
- Editor: VSCode

## 🧠 Algoritmos implementados

- Método Von Neumann
- Método Multiplicativo de Congruencias

## 🚀 Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd modelo-y-simulacion
   ```

2. Crea un entorno virtual:
   ```bash
   python -m venv venv
   ```

3. Activa el entorno virtual:
   - En Windows: `venv\Scripts\activate`
   - En Linux/Mac: `source venv/bin/activate`

4. Instala las dependencias:
   ```bash
   pip install -r requirements.txt
   ```

5. Ejecuta las migraciones:
   ```bash
   python manage.py migrate
   ```

6. Ejecuta el servidor:
   ```bash
   python manage.py runserver
   ```

## 📦 Dependencias

Las dependencias del proyecto están listadas en `requirements.txt`:
- Django==5.2
- scipy==1.16.1
- asgiref==3.8.1
- numpy==2.2.5
- pip==25.0.1
- pygame==2.6.1
- sqlparse==0.5.3
- tzdata==2025.2

**Nota:** El proyecto también utiliza bibliotecas frontend como Bootstrap, Chart.js, DataTables, FontAwesome y jQuery, pero estas están incluidas como archivos estáticos en el directorio `NumerosPseudoaleatorios/static/vendor/` y no requieren instalación vía pip.