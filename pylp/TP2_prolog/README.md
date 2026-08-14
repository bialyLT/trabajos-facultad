# TP2_prolog

Ingresar una descripcion de que se trata el proyecto

## 📋 Prerequisitos

- Docker Desktop

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <tu-repositorio>
cd TP2_prolog
```

### 2. Configurar variables de entorno

**Backend:**
```bash
cd backend
cp .env.example .env
# Edita .env con tus configuraciones
```

**Frontend:**
```bash
cd frontend
cp .env.example .env
# Edita .env con tus configuraciones
```

### 3. Levantar los contenedores

```bash
# Desde la raíz del proyecto
docker-compose up --build
```

Esto iniciará los servicios de backend y frontend. El backend usa SQLite local y el frontend se comunica con él vía Docker internal network.

### 4. Verificar la instalación

Abre tu navegador en:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api/health/

## 🔧 Comandos Útiles

### Docker

```bash
# Levantar servicios
docker-compose up

# Levantar en segundo plano
docker-compose up -d

# Reconstruir imágenes
docker-compose up --build

# Detener servicios
docker-compose down

# Ver logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Django (dentro del contenedor)

```bash
# Acceder al contenedor del backend
docker-compose exec backend sh

# (Si agregás modelos) Crear migraciones
python manage.py makemigrations

# Aplicar migraciones
python manage.py migrate

# Crear superusuario
python manage.py createsuperuser

# Ejecutar shell de Django
python manage.py shell

# Ejecutar tests
python manage.py test
```

### Frontend

```bash
# Acceder al contenedor del frontend
docker-compose exec frontend sh

# Instalar nueva dependencia
npm install <paquete>
```