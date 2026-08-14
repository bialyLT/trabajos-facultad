package ejercicio2.modelo;

import java.util.ArrayList;

public class Docente extends Empleado {
    private ArrayList<CargoDocente> cargos = new ArrayList();

    public Docente() {
        
    }

    public Docente(String apellidos, String nombres, String documento, CargoDocente cargo) {
        super(apellidos, nombres, documento);
        cargos.add(cargo);
    }

    public ArrayList<CargoDocente> getCargos() {
        return cargos;
    }

    public void agregarCargo(CargoDocente cargo) {
        cargos.add(cargo);
    }

    public void eliminarCargo(CargoDocente cargo) {
        cargos.remove(cargo);
    }
   
    public ArrayList<CargoDocente> listarCargos() {
        return cargos;
    }
}
