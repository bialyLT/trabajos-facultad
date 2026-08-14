package ejercicio2;

import java.util.ArrayList;

import ejercicio2.modelo.*;

public class App {
    public static void main(String[] args) {
        var empleados = new ArrayList<Empleado>();
        var noDocente1 = new NoDocente("Bialy", "Liam Tobias", "1", CategoriaNoDocente.CATEGORIA_1);
        var cargo1 = new CargoDocente(5, CategoriaDocente.JEFE_DE_TRABAJOS_PRACTICOS);
        var docente1 = new Docente("Biale", "Claudio", "2", cargo1);
        empleados.add(noDocente1);
        empleados.add(docente1);
        for (var e : empleados) {
            if (e instanceof NoDocente) {
                var noDocente = (NoDocente)e;
                System.out.println(noDocente.getApellidos() + " " + noDocente.getNombres());
            }
            if (e instanceof Docente) {
                var docente = (Docente)e;
                System.out.println(docente.getNombres() + " " + docente.getApellidos() + " " + docente.listarCargos());
            }
        }
    }
}
