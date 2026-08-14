public class Principal {
    public static void main(String[] args) {
        Ventilador ventilador1 = new Ventilador();
        Ventilador ventilador2 = new Ventilador();

        ventilador1.setVelocidad("RAPIDO");
        ventilador1.setRadio(10);
        ventilador1.setColor("amarillo");
        ventilador1.setEncendido(true);

        ventilador2.setVelocidad("MEDIO");

        System.out.println(ventilador1.toString());
        System.out.println(ventilador2.toString());
    }
}
