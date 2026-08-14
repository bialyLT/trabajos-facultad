function [xopt, fopt, niter, gnorm, dx] = grad_descent2(varargin)

if nargin==0
	x0=[3 3]';
elseif nargin==1
	x0= varargin{1};
end

% tolerancia
tol = 1e-6;

% Numero de iteraciones
maxiter = 10;

% minimo permitido pertuberacion
dxmin = 1e-6;

% tamaño de pazo
alpha = 0.1;

% gradiente inicial
gnorm = inf; x= x0; niter = 0; dx = inf;
f = @(x1,x2) x1.^2 + x1.*x2 + 3*x2.^2;
figure(1); clf; ezcontour(f,[-5 5 -5 5]); axis equal; hold on

while and(gnorm>=tol, and(niter<= maxiter, dx>=dxmin))
	% calcular el gradiente
	g= grad(x);
	gnorm = norm(g);
	xnew = x- alpha*g;

	if ~isfinite(xnew)
		niter
		error('x es inf o NaN')
	end
	plot([x(1) xnew(1)], [x(2) xnew(2)],'ko-')
	hold on
    pause(2)
    refresh
	niter=niter+1
	dx = norm(xnew-x)
	x = xnew;
end
xopt = x;
fopt = f2(xopt);
niter = niter - 1;

function g= grad(x)
g= [2*x(1)+x(2)
    x(1) + 6*x(2)]; 