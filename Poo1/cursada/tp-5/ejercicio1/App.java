package ejercicio1;

import ejercicio1.modelo.*;

public class App {
    public static void main(String[] args) {
        var pila = new Pila(2);
        try {
            pila.apilar("1");
            pila.apilar("2");
            pila.apilar("3");
        } catch (IllegalStateException e) {
            System.out.println("Error al operar la pila: " + e.getMessage());
        }
        System.out.println(pila.cantidadElementos());
    }
}