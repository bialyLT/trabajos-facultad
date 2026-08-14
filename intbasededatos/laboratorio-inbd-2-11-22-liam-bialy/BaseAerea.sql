--
-- ER/Studio 8.0 SQL Code Generation
-- Company :      insta
-- Project :      laboratorio-inbd-2-11-22-liam-bialy.DM1
-- Author :       anashei
--
-- Date Created : Wednesday, November 09, 2022 11:08:22
-- Target DBMS : PostgreSQL 8.0
--

-- 
-- TABLE: "asign_Av_Base" 
--

CREATE TABLE "asign_Av_Base"(
    "N_asignA"       int4    NOT NULL,
    "cod_Av"         int4    NOT NULL,
    cod_base         int4    NOT NULL,
    fecha_ingreso    date,
    fecha_salida     date,
    CONSTRAINT "PK5" PRIMARY KEY ("N_asignA", "cod_Av", cod_base)
)
;



-- 
-- TABLE: asign_trip_vuelos 
--

CREATE TABLE asign_trip_vuelos(
    "N_asignT"  int4        NOT NULL,
    cod_trip    int4        NOT NULL,
    "N_vuelo"   int4        NOT NULL,
    cod_pi      char(10)    NOT NULL,
    "cod_Av"    int4        NOT NULL,
    CONSTRAINT "PK7" PRIMARY KEY ("N_asignT", cod_trip, "N_vuelo", cod_pi, "cod_Av")
)
;



-- 
-- TABLE: aviones 
--

CREATE TABLE aviones(
    "cod_Av"     int4        NOT NULL,
    "tipo_Av"    char(20),
    capacidad    int4,
    CONSTRAINT "PK2" PRIMARY KEY ("cod_Av")
)
;



-- 
-- TABLE: base 
--

CREATE TABLE base(
    cod_base    int4        NOT NULL,
    jefe        char(20),
    lugar       char(20),
    CONSTRAINT "PK6" PRIMARY KEY (cod_base)
)
;



-- 
-- TABLE: pilotos 
--

CREATE TABLE pilotos(
    cod_pi       char(10)    NOT NULL,
    hrs_vuelo    float8,
    apellido     char(20)    NOT NULL,
    nombre       char(20),
    CONSTRAINT "PK1" PRIMARY KEY (cod_pi)
)
;



-- 
-- TABLE: tripulantes 
--

CREATE TABLE tripulantes(
    cod_trip    int4        NOT NULL,
    apellido    char(20),
    nombre      char(20),
    CONSTRAINT "PK3" PRIMARY KEY (cod_trip)
)
;



-- 
-- TABLE: vuelos 
--

CREATE TABLE vuelos(
    "N_vuelo"     int4         NOT NULL,
    cod_pi        char(10)     NOT NULL,
    "cod_Av"      int4         NOT NULL,
    origen        char(20),
    destino       char(20),
    hr_partida    timestamp,
    hr_llegada    timestamp,
    CONSTRAINT "PK4" PRIMARY KEY ("N_vuelo", cod_pi, "cod_Av")
)
;



-- 
-- TABLE: "asign_Av_Base" 
--

ALTER TABLE "asign_Av_Base" ADD CONSTRAINT "Refaviones3" 
    FOREIGN KEY ("cod_Av")
    REFERENCES aviones("cod_Av")
;

ALTER TABLE "asign_Av_Base" ADD CONSTRAINT "Refbase4" 
    FOREIGN KEY (cod_base)
    REFERENCES base(cod_base)
;


-- 
-- TABLE: asign_trip_vuelos 
--

ALTER TABLE asign_trip_vuelos ADD CONSTRAINT "Reftripulantes5" 
    FOREIGN KEY (cod_trip)
    REFERENCES tripulantes(cod_trip)
;

ALTER TABLE asign_trip_vuelos ADD CONSTRAINT "Refvuelos6" 
    FOREIGN KEY ("N_vuelo", cod_pi, "cod_Av")
    REFERENCES vuelos("N_vuelo", cod_pi, "cod_Av")
;


-- 
-- TABLE: vuelos 
--

ALTER TABLE vuelos ADD CONSTRAINT "Refpilotos1" 
    FOREIGN KEY (cod_pi)
    REFERENCES pilotos(cod_pi)
;

ALTER TABLE vuelos ADD CONSTRAINT "Refaviones2" 
    FOREIGN KEY ("cod_Av")
    REFERENCES aviones("cod_Av")
;


