package ejercicio_clase_6.modelo;
import java.util.ArrayList;

public class Estudiante {
    private int legajo;
    private String nombre;
    private String apellido;
    private String documento;
    private ArrayList<Curso> cursos = new ArrayList<>();

    public Estudiante(int legajo, String nombre, String apellido, String documento, ArrayList<Curso> cursos) {
        this.legajo = legajo;
        this.nombre = nombre;
        this.apellido = apellido;
        this.documento = documento;
        for (int i = 0; i < cursos.length; i++) {
            cursos[i] = cursos[i].addEstudiante(this);
        }
    }
}
