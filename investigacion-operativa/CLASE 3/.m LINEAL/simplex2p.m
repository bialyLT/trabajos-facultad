function simplex2p(type, c, A, rel, b)
% Método de dos fases para resolver el problema

%                     min(o max) z = c*x
%                     Sujeto a  Ax rel b
%                                   x >= 0

% Para el problema de minimizaciónion tipear(type) = 'min' 
% para maximización = 'max'.
% El parámetro rel es un string según caracteristicas desigualdad o igualdad.
% Si hay una inecuación del tipo menor o igual , una igualdad y una de
% mayor o igual,  rel = '<=>'.
% type='max';c=[5 4];A=[6 4;1 2;-1 1;0 1];b=[24;6;1;2]; 
% type='max';c=[1 1];rel='>>><';A=[1 0;0 1;-0.5 1;1 1];b=[20;40;0;150]; 
clc
format rat
if (type == 'min')
mm = 0;
else
mm = 1;
c = -c;
end
b = b(:);
c = c(:)';
[m, n] = size(A);
n1 = n;
les = 0;
neq = 0;
red = 0;
if length(c) < n
c = [c zeros(1,n-length(c))];
end
for i=1:m
if(rel(i) == '<')
A = [A vr(m,i)];
les = les + 1;
elseif(rel(i) == '>')
A = [A -vr(m,i)];
else
neq = neq + 1;
end
end
ncol = length(A);
if les == m
c = [c zeros(1,ncol-length(c))];
A = [A;c];
A = [A [b;0]];
[subs, A, z, p1] = loop(A, n1+1:ncol, mm, 1, 1);
disp(' fin fase  1')
disp(' *********************************')
else
A = [A eye(m) b];
if m > 1
w = -sum(A(1:m,1:ncol));
else
w = -A(1,1:ncol);
end
c = [c zeros(1,length(A)-length(c))];
A = [A;c];
A = [A;[w zeros(1,m) -sum(b)]];
subs = ncol+1:ncol+m;
av = subs;
[subs, A, z, p1] = loop(A, subs, mm, 2, 1);
if p1 == 'y'
disp(' fin fase 1')
disp(' *********************************')
end
nc = ncol + m + 1;
x = zeros(nc-1,1);
x(subs) = A(1:m,nc);
xa = x(av);
com = intersect(subs,av);
if (any(xa) ~= 0)
disp(sprintf('\n\n region factible vacía\n'))
format short
return
else
if ~isempty(com)
red = 1;
end
end
A = A(1:m+1,1:nc);
A =[A(1:m+1,1:ncol) A(1:m+1,nc)];
[subs, A, z, p1] = loop(A, subs, mm, 1, 2);
if p1 == 'y'
disp(' fin fase 2')
disp(' *********************************')
end
end
if (z == inf | z == -inf)
return
end
[m, n] = size(A);
x = zeros(n,1);
x(subs) = A(1:m-1,n);
x = x(1:n1);
if mm == 0
z = -A(m,n);
else
z = A(m,n);
end
disp(sprintf('\n\n Problema tiene una solucion óptima finita\n'))
disp(sprintf('\n Valores de las variables legitimas:\n'))
for i=1:n1
disp(sprintf(' x(%d)= %f ',i,x(i)))
end
disp(sprintf('\n valor de la FO en el punto óptimo:\n'))
disp(sprintf(' z= %f',z))
t = find(A(m,1:n-1) == 0);
if length(t) > m-1
str = 'Problema tiene infinitas soluciones';
msgbox(str,'Warning Window','warn')
end
if red == 1
disp(sprintf('\n sistema restricto redundante\n\n'))
end
format short

function [subs, A, z, p1]= loop(A, subs, mm, k, ph)
% lop proncipal del algoritmo the simplex primal .
% Regla de Bland'para evitar ciclamiento.
tbn = 0;
str1 = '¿Querría ver en el monitor el progreso de fase 1?';
str2 = '¿Querría ver en el monitor el progreso de fase 2?';
if ph == 1
str = str1;
else
str = str2;
end
question_ans = questdlg(str,'Make a choice Window','Yes','No','No');
if strcmp(question_ans,'Yes')
p1 = 'y';
end
if p1 == 'y' & ph == 1
disp(sprintf('\n\n tabla inicial'))
A
disp(sprintf(' Presione una tecla para seguir ...\n\n'))
pause
end
if p1 == 'y' & ph == 2
tbn = 1;
disp(sprintf('\n\n Tabla %g',tbn))
A
disp(sprintf(' Presione una tecla para seguir ...\n\n'))
pause
end
[m, n] = size(A);
[mi, col] = Br(A(m,1:n-1));
while ~isempty(mi) & mi < 0 & abs(mi) > eps
t = A(1:m-k,col);
if all(t <= 0)
if mm == 0
z = -inf;
else
z = inf;
end
disp(sprintf('\n solución óptima no acotada con z=%s\n',z))
return
end
[row, small] = MRT(A(1:m-k,n),A(1:m-k,col));
if ~isempty(row)
if abs(small) <= 100*eps & k == 1
[s,col] = Br(A(m,1:n-1));
end
if p1 == 'y'
disp(sprintf(' fila pivot -> %g columna pivot ->%g',...
row,col))
end
A(row,:)= A(row,:)/A(row,col);
subs(row) = col;
for i = 1:m
if i ~= row
A(i,:)= A(i,:)-A(i,col)*A(row,:);
end
end
[mi, col] = Br(A(m,1:n-1));
end
tbn = tbn + 1;
if p1 == 'y'
disp(sprintf('\n\n Tabla %g',tbn))
A
disp(sprintf(' Presione una tecla para seguir ...\n\n'))
pause
end
end
z = A(m,n);

function e = vr(m,i)
% La coordenada del vector e en el m espacio Euclideano.
e = zeros(m,1);
e(i) = 1;

function [m, j] = Br(d)
% Implementación de la regla de Blanda un d.
% esta función se llama con las soguientes funciones:
% simplex2p, dsimplex, addconstr, simplex and cpa.
% parámetros de salida:
% m - primer numero negativo en el d
% j - indoce de la entrada m.
ind = find(d < 0);
if ~isempty(ind)
j = ind(1);
m = d(j);
else
m = [];
j = [];
end

function [row, mi] = MRT(a, b)
% La razón de cociente mínimo (MRT) realizda sobre los  vectores a y b.
% Parámeteros de salida:
% row – indice de la fila pivot 
% mi – valppor del cociente menor.
m = length(a);
c = 1:m;
a = a(:);
b = b(:);
l = c(b > 0);
[mi, row] = min(a(l)./b(l));
row = l(row);


