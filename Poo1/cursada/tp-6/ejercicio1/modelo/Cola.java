package ejercicio1.modelo;
import java.util.ArrayList;
import java.util.NoSuchElementException;

public class Cola implements Coleccion {
    private ArrayList<Integer> elementos;

    public void crear() {
        elementos = new ArrayList<>();
    }

    @Override
    public void agregar(int elemento) {
        elementos.add(elemento);
    }

    @Override
    public int quitar() {
        if (elementos.isEmpty()) {
            throw new NoSuchElementException("La cola está vacía");
        }
        return elementos.remove(0);
    }

    @Override
    public int obtener() {
        if (elementos.isEmpty()) {
            throw new NoSuchElementException("La cola está vacía");
        }
        return elementos.get(0);
    }

    @Override
    public int cantidad() {
        return elementos.size();
    }
}
