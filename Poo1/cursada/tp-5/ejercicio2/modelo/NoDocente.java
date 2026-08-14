package ejercicio2.modelo;

public class NoDocente extends Empleado {

    private CategoriaNoDocente categoria;

    public NoDocente(String apellidos, String nombres, String documento, CategoriaNoDocente categoria) {
        super(apellidos, nombres, documento);
        this.categoria = categoria;
    }

    public CategoriaNoDocente getCategoria() {
        return categoria;
    }

    public void setCategoria(CategoriaNoDocente categoria) {
            this.categoria = categoria;
    }

}
