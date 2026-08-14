package modelo;

public class Plato {
    private int id;
    private String nombre;
    private float precio;
    private CategoriaPlato categoria;

    public Plato() {
    }

    public Plato(int id, String nombre, float precio, CategoriaPlato categoria) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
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

    public float getPrecio() {
        return precio;
    }

    public void setPrecio(float precio) {
        this.precio = precio;
    }

    public CategoriaPlato getCategoria() {
        return categoria;
    }

    public void setCategoria(CategoriaPlato categoria) {
        this.categoria = categoria;
    }

    @Override
    public String toString() {
        return "Plato: " + nombre + ", precio: " + precio + ", categoria: " + categoria;
    }





}