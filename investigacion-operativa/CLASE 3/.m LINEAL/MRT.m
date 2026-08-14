function [row, mi] = MRT(a, b)
% prueba de razón mínima (MRT) realizada sobre  vectores a y b.
% parámetros de salida:
% row – indicee de fila  pivot 
% mi – valor de la menor razón.
m = length(a);
c = 1:m;
a = a(:);
b = b(:);
l = c(b > 0);
[mi, row] = min(a(l)./b(l));
row = l(row);
