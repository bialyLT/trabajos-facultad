package ejercicio2.modelo;

public class CargoDocente {
    private int dedicacion;
    private CategoriaDocente categoria;
    
    public CargoDocente(int dedicacion, CategoriaDocente categoria) {
        this.dedicacion = dedicacion;
        this.categoria = categoria;
    }

    public int getDedicacion() {
        return dedicacion;
    }

    public void setDedicacion(int dedicacion) {
        if (dedicacion <= 0) {
            throw new IllegalStateException("Se ingreso una dedicacion incorrecta");
        }
        this.dedicacion = dedicacion;
    }

    public CategoriaDocente getCategoria() {
        return categoria;
    }

    public void setCategoria(CategoriaDocente categoria) {
        this.categoria = categoria;
    }

    @Override
    public String toString() {
        return "CargoDocente [dedicacion=" + dedicacion + ", categoria=" + categoria + "]";
    }
    
}
