package ejercicio_clase_6.modelo;

import java.util.ArrayList;

public class Facultad {
    private String nombre;
    private String direccion;
    private ArrayList<Curso> cursos = new ArrayList<>();

    public Facultad(String nombre, String direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    public void setDireccion( String direccion){
        this.direccion = direccion;
    }

    public ArrayList<Curso> getCursos() {
        return cursos;
    }
    
    public void setCursos(ArrayList<Curso> cursos) {
        //
    }


    
    

    
}
