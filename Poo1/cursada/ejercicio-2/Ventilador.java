public class Ventilador {
    private static final int LENTO = 1;
    private static final int MEDIO = 2;
    private static final int RAPIDO = 3;

    private int velocidad = LENTO;
    private boolean encendido = false;
    private double radio = 5;
    private String color = "azul";

    public int getVelocidad() {
        return velocidad;
    }
    public void setVelocidad(String velocidad) {
        switch (velocidad) {
            case "RAPIDO":
                this.velocidad = RAPIDO;
                break;
            case "MEDIO":
                this.velocidad = MEDIO;
                break;
            case "LENTO":
                this.velocidad = LENTO;
                break;
            default:
                break;
        }
    }
    public boolean isEncendido() {
        return encendido;
    }
    public void setEncendido(boolean encendido) {
        this.encendido = encendido;
    }
    public double getRadio() {
        return radio;
    }
    public void setRadio(double radio) {
        this.radio = radio;
    }
    public String getColor() {
        return color;
    }
    public void setColor(String color) {
        this.color = color;
    }

    public String toString(){
        if (isEncendido()) {
           return "Velocidad: " + this.velocidad + " color: " + this.color + " radio: " + this.radio;             
        }
        return "Color: " + this.color + " Radio: " + this.radio + " el ventilador esta apagado.";
    }
}
