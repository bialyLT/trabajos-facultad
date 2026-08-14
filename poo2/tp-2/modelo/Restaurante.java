package modelo;

public class Restaurante {
    private int id;
    private String nombre;
    private String direccion;
    
    public Restaurante() {
    }

    public Restaurante(String nombre, String direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    public int getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    @Override
    public String toString() {
        return "Nombre del restaurante: " + nombre + ", direccion: " + direccion;
    }

}