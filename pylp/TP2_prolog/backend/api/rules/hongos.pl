% arbol.pl: árbol de decisión traducido a Prolog

% Reglas del árbol de decisión (basadas en los atributos con valores sí/no)

% Rama 1: odor_n = no (<=0.50)
clase(M, venenoso) :- odor_n(M, no), stalk_root_c(M, no), stalk_surface_below_ring_y(M, no), odor_a(M, no), odor_l(M, no).
clase(M, comestible) :- odor_n(M, no), stalk_root_c(M, no), stalk_surface_below_ring_y(M, no), odor_a(M, no), odor_l(M, si).
clase(M, comestible) :- odor_n(M, no), stalk_root_c(M, no), stalk_surface_below_ring_y(M, no), odor_a(M, si).
clase(M, comestible) :- odor_n(M, no), stalk_root_c(M, no), stalk_surface_below_ring_y(M, si).
clase(M, venenoso) :- odor_n(M, no), stalk_root_c(M, si), ring_type_p(M, no).
clase(M, comestible) :- odor_n(M, no), stalk_root_c(M, si), ring_type_p(M, si).
% Rama 2: odor_n = si (>0.50)
clase(M, comestible) :- odor_n(M, si), spore_print_color_r(M, no), stalk_surface_below_ring_y(M, no), cap_surface_g(M, no), gill_size_n(M, no).
clase(M, comestible) :- odor_n(M, si), spore_print_color_r(M, no), stalk_surface_below_ring_y(M, no), cap_surface_g(M, no), gill_size_n(M, si), population_c(M, no).
clase(M, venenoso) :- odor_n(M, si), spore_print_color_r(M, no), stalk_surface_below_ring_y(M, no), cap_surface_g(M, no), gill_size_n(M, si), population_c(M, si).
clase(M, venenoso) :- odor_n(M, si), spore_print_color_r(M, no), stalk_surface_below_ring_y(M, no), cap_surface_g(M, si).
clase(M, venenoso) :- odor_n(M, si), spore_print_color_r(M, no), stalk_surface_below_ring_y(M, si), stalk_color_above_ring_n(M, no).
clase(M, comestible) :- odor_n(M, si), spore_print_color_r(M, no), stalk_surface_below_ring_y(M, si), stalk_color_above_ring_n(M, si).
clase(M, venenoso) :- odor_n(M, si), spore_print_color_r(M, si).
% Consulta interactiva para clasificar un ejemplar sin necesidad de definir hechos previos
clasificar :-
    write('sin olor? (si/no): '), read(OdorN),
    write('raiz del tallo es tipo garrote? (si/no): '), read(StalkRootC),
    write('superficie del tallo bajo el anillo es escamosa? (si/no): '), read(StalkSurfaceBelowRingY),
    write('tiene olor a almendra? (si/no): '), read(OdorA),
    write('tiene olor a anis? (si/no): '), read(OdorL),
    write('el anillo es de tipo colgante? (si/no): '), read(RingTypeP),
    write('color de la impresión de esporas es verde? (si/no): '), read(SporePrintColorR),
    write('la superficie del sombrero es surcada? (si/no): '), read(CapSurfaceG),
    write('tamaño de las láminas es estrecha? (si/no): '), read(GillSizeN),
    write('tamaño de población es agrupada? (si/no): '), read(PopulationC),
    write('color tallo sobre el anillo es marron? (si/no): '), read(StalkColorAboveRingN),

    % Construimos un identificador temporal M para evaluarlo
    M = ejemplar,

    % Definimos hechos temporales para el ejemplar M con las respuestas del usuario
    assertz(odor_n(M, OdorN)),
    assertz(stalk_root_c(M, StalkRootC)),
    assertz(stalk_surface_below_ring_y(M, StalkSurfaceBelowRingY)),
    assertz(odor_a(M, OdorA)),
    assertz(odor_l(M, OdorL)),
    assertz(ring_type_p(M, RingTypeP)),
    assertz(spore_print_color_r(M, SporePrintColorR)),
    assertz(cap_surface_g(M, CapSurfaceG)),
    assertz(gill_size_n(M, GillSizeN)),
    assertz(population_c(M, PopulationC)),
    assertz(stalk_color_above_ring_n(M, StalkColorAboveRingN)),

    (   clase(M, Clase)
    ->  write('Clase resultante: '), write(Clase), nl
    ;   write('No se pudo determinar la clase con esos datos.'), nl
    ),

    % Limpiamos hechos temporales para evitar contaminación de consultas futuras
    retractall(odor_n(M, _)),
    retractall(stalk_root_c(M, _)),
    retractall(stalk_surface_below_ring_y(M, _)),
    retractall(odor_a(M, _)),
    retractall(odor_l(M, _)),
    retractall(ring_type_p(M, _)),
    retractall(spore_print_color_r(M, _)),
    retractall(cap_surface_g(M, _)),
    retractall(gill_size_n(M, _)),
    retractall(population_c(M, _)),
    retractall(stalk_color_above_ring_n(M, _)).
