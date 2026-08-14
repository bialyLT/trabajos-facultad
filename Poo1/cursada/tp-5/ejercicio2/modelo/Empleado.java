package ejercicio2.modelo;

import java.time.LocalDate;

public class Empleado {

    private String apellidos;
    private String nombres;
    private String documento;
    private LocalDate fechaIngreso = LocalDate.now();

    public Empleado(){}

    public Empleado(String apellidos, String nombres, String documento) {
        this.apellidos = apellidos;
        this.nombres = nombres;
        this.documento = documento;
    }

    public String getApellidos() {
        return apellidos;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public String getNombres() {
        return nombres;
    }

    public void setNombres(String nombres) {
        this.nombres = nombres;
    }

    public String getDocumento() {
        return documento;
    }

    public void setDocumento(String documento) {
        this.documento = documento;
    }

    public LocalDate getFechaIngreso() {
        return fechaIngreso;
    }
    
}
