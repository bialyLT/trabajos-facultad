# Práctica Guiada 2 – gRPC (Sistemas Distribuidos)

## Grupo: grupo03
**Integrantes:**
- Anton, Belen
- Berent, Natali
- Bialy, Liam
---
## Descripción
El código implementa un sistema de monitoreo distribuido utilizando gRPC. El servidor escucha conexiones de clientes y espera recibir mensajes de heartbeats cada 5 segundos. Si un cliente deja de enviar heartbeats, el servidor lo marca como inactivo.
## Detalles de implementación
### Estructura del proyecto
```
grpc-pg-2/
├── cmd/
│   ├── client/
│   │   └── main.go
│   └── server/
│       └── main.go
├── proto/
│   └── monitor.proto
├── go.mod
├── go.sum
└── README.md
```     
### Archivos principales
- `cmd/servidor/main.go`: Contiene la implementación del servidor gRPC que recibe los heartbeats de los clientes.
- `cmd/cliente/main.go`: Contiene la implementación del cliente gRPC que envía heartbeats al servidor.   
- `proto/monitor.proto`: Define el servicio gRPC y los mensajes utilizados para la comunicación entre el cliente y el servidor.
- `go.mod` y `go.sum`: Archivos de gestión de dependencias de Go.


## Instrucciones
## Cómo compilar los archivos .proto

Para generar los archivos necesarios a partir de la definición del servicio gRPC, se debe ejecutar el siguiente comando desde la raíz del proyecto:

```bash
## protoc --go_out=. --go-grpc_out=. proto/monitor.proto

## Cómo ejecutar el servidor

Para iniciar el servidor, se debe ejecutar el siguiente comando:
```bash     
go run servidor/main.go

## Cómo ejecutar el cliente
Para iniciar el cliente, se debe ejecutar el siguiente comando:

```bash
go run cliente/main.go
```
## Cómo probar el sistema
1. Iniciar el servidor en una terminal.
2. Iniciar uno o más clientes en otras terminales.
3. Observar los mensajes de heartbeats enviados por los clientes y la detección de fallos por parte del servidor.
4. Para simular un fallo, se puede detener un cliente (usando `Ctrl+C` en su terminal) y observar cómo el servidor lo marca como inactivo después de un tiempo sin recibir heartbeats.


##  ¿Qué implica aumentar/disminuir la frecuencia de envíos de heartbeats?

Aumentar la frecuencia de envío de heartbeats (por ejemplo, cada 2 segundos en vez de 5) hace que el servidor detecte fallas más rápidamente, pero también aumenta la carga de red y procesamiento.
Disminuir la frecuencia (por ejemplo, cada 10 segundos) reduce el tráfico y consumo de recursos, pero retrasa la detección de fallos, lo cual puede ser riesgoso en sistemas críticos.
Por lo tanto, debe buscarse un equilibrio entre tiempo de detección y eficiencia del sistema.
