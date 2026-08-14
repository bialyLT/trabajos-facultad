function [m, j] = Br(d)
% Implementación de la regla de Blund al array d.
% se llama dentro de las siguientes funciones:
% simplex2p, dsimplex, addconstr, simplex y cpa.
% parámetros de salida:
% m - primer número negativo en array d
% j - indice de la entrada m.
ind = find(d < 0);
if ~isempty(ind)
j = ind(1);
m = d(j);
else
m = [];
j = [];
end
