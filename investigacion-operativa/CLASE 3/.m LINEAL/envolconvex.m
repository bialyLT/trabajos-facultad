function envolconvex(A,b,c,direccion)
% solución gráfica para un PL
% Programación lineal, en 2 variables
% Datos
% A=matriz tecnológica
% b=vector de recursos
% c= vector de costos
% direccion=cadena de la dirección de las variables
% Resultados
%
% max  z=143x1 + 60x2
% s.a.   120x1 +210x2<=15000
%        110x1 + 30x2<= 4000 
%           x1 +   x2<=   75
%
%A=[120 210;110 30;1 1]; b=[15000;4000;75]; c=[143 60];direccion='<<<';
%envolconvex(A,b,c,direccion)
clf;
[m n]=size(A);
if n ~= 2
  string='El problema es sólo para dos variables';
  msgbox(string,'Error Window envolconvex','help');
  return
end
% crear la sub-matriz de holguras e invocar a corner
A=[A,eye(m)];
for k=1:m
  if direccion(k)=='>'
     A(k,n+k)=-1;
  end
  if b(k)<0
    A(k,:)=-A(k,:);
    b(k)=-b(k);
  end    
end
n=n+m;
vertices=corner(A,b);
if length(vertices)==0
  error('No existe región factible')
end
vertices=vertices(1:2,:);
vertices=deleteCol(vertices);
d=corner([A;ones(1,n)],[zeros(m,1);1]);
if length(d)>0
  error('No existe región factible acotada');
end
x1=vertices(1,:);
x2=vertices(2,:);
k=convhull(x1,x2);
hold on;
fill(x1(k),x2(k),'r');
xlabel('x_1','FontSize',15);
ylabel('x_2','FontSize',15);
z=c*vertices;
z0=max(z);
%xmax=max(vertices(1,:)); xmin=min(vertices(1,:));
j=find(z==z0);
x0=vertices(1,j); y0=vertices(2,j);
if c(1)*c(2) ~= 0
   x=[0.9*x0,1.1*x0];
   y=y0+(-c(1)/c(2))*(x-x0);
   plot(x,y,'b--','LineWidth',2);
end
title(['Región de la solución factible, con z = ',num2str(z0)],'FontSize',15);
text(x0,y0,[' (',num2str(x0),',',num2str(y0),')'],'FontSize',15);
plot(x0,y0,'o','MarkerEdgeColor','k','MarkerFaceColor','g','MarkerSize',10);
grid on;

function puntos=deleteCol(puntos)
% Elimina columnas repetidas
[nn,L]=size(puntos);
v=[];
for i=1:L-1
  for j=i+1:L
    x=puntos(:,i);
    y=puntos(:,j);
    if all(x==y)
       v=[v,j];
    end
  end
end
puntos(:,v)=[];


function puntos=corner(A,b)
% puntos extremos para un PL
[m,n]=size(A);
puntos=[];
if n>=m
   combin=nchoosek(n,m); %coeficientes binomiales
   v=nchoosek(1:n,m);
   % matriz v, contiene todas las combinaciones
   % n filas y m columnas
   for k=1:combin
     y=zeros(n,1);
     x=inv(A(:,v(k,:)))*b;
     if all(x>=0 & (x ~= inf & x~= -inf))
        y(v(k,:))=x;
        puntos=[puntos y];
     end
   end
else
  error('número de ecuaciones es > número de variables');
end 
puntos
% eliminar puntos repetidos
puntos=deleteCol(puntos);