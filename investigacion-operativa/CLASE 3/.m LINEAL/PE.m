% [x,val,status]=PE(f,A,b,Aeq,beq,lb,ub,M,e)
% esta función resuelve el problema lineal mixto-entero
%   min f*x
%  sujeto a
%        A*x <=b
%        Aeq * x = beq   
%        lb <= x <= ub
%        M es un vector de índices para las variables que se restringen a enteras
%        e tolerancia de entero 
% las vaariables devueltas son:
% x : la solución
% val: valor de la Fo en el óptimo
% status =1 si es exitoso
%        =0 si se alcanzó el número máximo de iteraciones en la función linprog 
%        =-1 si no hay solución
% Ejemplo:
%        maximizar 17 x1 + 12 x2 
%        sujeta a
% 	             10 x1 + 7 x2 <=40
%                   x1 +   x2 <= 5
%                   x1, x2 >=0 y son enteras
% f=[-17, -12]; %toma su negativo si el problema es de máximo
% A=[ 10  7; 1 1];
% B=[40; 5];
% lb=[0 0];
% ub=[inf inf];
% M=[1,2];
% e=2^-24;
% [x v status]= PE(f,A,B,[ ],[ ],lb,ub,M,e)

function [x,val,status]=PE(f,A,b,Aeq,beq,lb,ub,M,e)
options = optimset('display','off');
bound=inf; % cota inicial
[x0,val0]=linprog(f,A,b,Aeq,beq,lb,ub,[ ],options); 
[x,val,status,b]=rec(f,A,b,Aeq,beq,lb,ub,x0,val0,M,e,bound); % función recursiva que procesa el árbol de ramificación y poda  

function [xx,val,status,bb]=rec(f,A,b,Aeq,beq,lb,ub,x,v,M,e,bound) 
options = optimset('display','off');
% x es una solución inicial y v es su valor de la FO

% resuelve el modelo PL conlas restricciones de enteros eliminadas
[x0,val0,status0]=linprog(f,A,b,Aeq,beq,lb,ub,[],options); 

% si la solución es no factible o el valor de la FO es mayor que la cota
% actual vuelve con la solución inicial
if status0<=0 | val0 > bound  
    xx=x; val=v; status=status0; bb=bound;
    return;
end

% si los variables restrictas a enteros lo hacen dentro de la la
% tolerancia entrada

ind=find( abs(x0(M)-round(x0(M)))>e ); 
if isempty(ind)
    status=1;        
    if val0 < bound    %esta solución es mejor que la solución actual, por tanto, reemplazar
        x0(M)=round(x0(M));
        xx=x0;        
        val=val0;
        bb=val0;
    else
        xx=x;  % retornar la solución de entrada
        val=v;
        bb=bound;
    end
    return
end

% si venimos aquí, esto significa que la solución de la relajación LP es factible y da menos valor
% que la cota actual  pero algunas de las variables de número entero en restricciones no son números enteros. 
% Por lo tanto, tomamos la primera que no es entero y formamos dos problemas de PL y 
% resolverlos de forma recursiva llamando a la misma función (ramificación)

% Primer problema PL con la restricció agregada Xi <= piso(Xi) , i=ind(1)
br_var=M(ind(1));
br_value=x(br_var);
if isempty(A)
    [r c]=size(Aeq);
else
    [r c]=size(A);
end
A1=[A ; zeros(1,c)];
A1(end,br_var)=1;
b1=[b;floor(br_value)];

% segundo PL con la restricción agregada Xi >= techo(Xi) , i=ind(1)
A2=[A ;zeros(1,c)];
A2(end,br_var)=-1;
b2=[b; -ceil(br_value)];


% resuelve el primer PL
[x1,val1,status1,bound1]=rec(f,A1,b1,Aeq,beq,lb,ub,x0,val0,M,e,bound);
status=status1;
if status1 >0 & bound1<bound % si la solución es exitosa y da una cota mejor 
   xx=x1;
   val=val1;
   bound=bound1;
   bb=bound1;
else
    xx=x0;
    val=val0;
    bb=bound;
end
    
% resuelve el segundo PL
[x2,val2,status2,bound2]=rec(f,A2,b2,Aeq,beq,lb,ub,x0,val0,M,e,bound);

if status2 >0 & bound2<bound % si la solución es exitosa y da una cota mejor
    status=status2;
    xx=x2;
    val=val2;
    bb=bound2;
end