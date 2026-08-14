package ejercicio_clase_6.modelo;
import java.time.LocalDate;

public class Curso {
    private String nombre;
    private Facultad facultad;
    private LocalDate fechaInicio;
    private LocalDate fechaFinalizacion;
    
    public Curso(String nombre, Facultad facultad, LocalDate fechaInicio, LocalDate fechaFinalizacion) {
        this.nombre = nombre;
        this.facultad = facultad;
        this.fechaInicio = fechaInicio;
        this.fechaFinalizacion = fechaFinalizacion;
        this.facultad.getCursos().add(this);
    }

}