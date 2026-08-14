package ejercicio1.modelo;

import java.util.ArrayList;

public class Pila {
    private int cantidad;
    private ArrayList<String> elementos = new ArrayList<>();

    public Pila() {
        this.cantidad = 10;
    }

    public Pila(int cantidad) {
        if (cantidad > 0) {
            this.cantidad = cantidad;
        } else {
            throw new IllegalStateException("Se debe ingresar un numero mayor que 0");
        }
    }

    public void apilar(String elemento) {
        if (elementos.size() < cantidad) {
            elementos.add(elemento);
            return;
        }
        throw new IllegalStateException("La pila está llena");
    }

    public String desapilar() {
        if (elementos.isEmpty()) {
            throw new IllegalStateException("La pila está vacía");
        }
        return elementos.remove(elementos.size() - 1);
    } 

    public int cantidadElementos(){
        return elementos.size();
    }
}
