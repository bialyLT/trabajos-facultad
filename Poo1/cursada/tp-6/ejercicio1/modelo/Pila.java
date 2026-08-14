package ejercicio1.modelo;
import java.util.ArrayList;
import java.util.NoSuchElementException;


public class Pila implements Coleccion {
    private ArrayList<Integer> elementos;

    @Override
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
            throw new NoSuchElementException("La pila está vacía");
        }
        return elementos.remove(elementos.size() - 1);
    }

    @Override
    public int obtener() {
        if (elementos.isEmpty()) {
            throw new NoSuchElementException("La pila está vacía");
        }
        return elementos.get(elementos.size() - 1);
    }
    
    @Override
    public int cantidad() {
        return elementos.size();
    }
}
