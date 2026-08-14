package modelo;

public class Mesa {
    private int id;
    private String descripcion;

    public Mesa() {
    }

    public Mesa(String descripcion) {
        this.descripcion = descripcion;
    }


    public int getId() {
        return id;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    @Override
    public String toString() {
        return "Mesa: " + id + ", descripcion: " + descripcion;
    }

}