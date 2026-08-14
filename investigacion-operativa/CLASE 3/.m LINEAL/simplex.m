function[A, subs, x, z] = simplex(type, c, A, b, varargin);
% algoritmo simplex para el problema PL
% min(max) z = c*x
% Sujeta to: Ax <= b
% x >= 0
% Vector b debe ser no negativo.
% para minimización tipear como  string  = 'min',
% sino = 'max'.
% El quinto argumento de entrada es opcional; si se pone 'y',
% se muestran los tableros inicial y final
% en la pantalla.
% parámetros de salida:
% A - tabla final del método simplex
% subs - indices de las variables básicas en el tablero final
% x - solución óptima
% z - valor de la función objetivo en x.
if any(b < 0)
error(' lado derecho de las restricciones deben ser no negativos.')
end
if type == 'min'
tp = -1;
else
tp = 1;
c = -c;
end
[m, n] = size(A);
A = [A eye(m)];
b = b(:);
c = c(:)';
A = [A b];
d = [c zeros(1,m+1)];
A = [A;d];
if nargin == 5
disp(sprintf('________________________________________________'))
disp(sprintf('\n Tabla del Simplex'))
disp(sprintf('________________________________________________'))
disp(sprintf('\n tabla inicial\n'))
A
disp(sprintf(' Presione cualquier tecla para seguir ...\n\n'))
pause
end
[mi, col] = Br(A(m+1,1:m+n));
subs = n+1:m+n;
while ~isempty(mi) & mi < 0 & abs(mi) > eps
t = A(1:m,col);
if all(t <= 0)
disp(sprintf('\n Problema tiene función objetivo no acotada'));
x = zeros(n,1);
if tp == -1
z = -inf;
else
z = inf;
end
return;
end
row = MRT(A(1:m,m+n+1),A(1:m,col));
if ~isempty(row)
A(row,:)= A(row,:)/A(row,col);
subs(row) = col;
for i = 1:m+1
if i ~= row
A(i,:)= A(i,:)-A(i,col)*A(row,:);
end
end
end
[mi, col] = Br(A(m+1,1:m+n));
end
z = tp*A(m+1,m+n+1);
x = zeros(1,m+n);
x(subs) = A(1:m,m+n+1);
x = x(1:n)';
if nargin == 5
disp(sprintf('\n\n tabla final'))
A
disp(sprintf(' Presione cualquier tecla para seguir ...\n'))
pause
end


