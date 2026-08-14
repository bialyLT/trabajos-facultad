select * from asign_trip_vuelos
inner join vuelos on asign_trip_vuelos.N_vuelo=vuelos.N_vuelo
where N_vuelo = 1;

select * from base 
inner join "asign_Av_Base" on base.cod_base=asign_Av_Base.cod_base
where cod_base = 3;


select * from tripulantes
inner join "asign_trip_vuelos" on tripulantes.cod_trip=asign_trip_vuelos.cod_trip
inner join vuelos on asign_trip_vuelos.cod_Av=vuelos.cod_Av
where vuelos.cod_Av= 5 and asign_trip_vuelos.cod_trip = 2;