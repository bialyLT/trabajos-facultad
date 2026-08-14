import java.math.BigDecimal;
import java.time.LocalDateTime;

public class Cuenta {
    private int id = 0; 
    private BigDecimal saldo = BigDecimal.ZERO;
    private static BigDecimal tasaInteresAnual = BigDecimal.ZERO;
    private static BigDecimal tasaInteresMensual = BigDecimal.ZERO;
    private LocalDateTime fechaCreacion;
    
    public Cuenta() {}
    public Cuenta(int id, BigDecimal saldo) { 
        this.id = id;
        this.saldo = saldo;
        tasaInteresAnual = BigDecimal.ZERO;
        tasaInteresMensual = BigDecimal.ZERO;
        this.fechaCreacion = LocalDateTime.now(); 
    }
    public BigDecimal getSaldo() {
        return saldo;
    }
    public void setSaldo(BigDecimal saldo) {
        this.saldo = saldo;
    }
    public BigDecimal getTasaInteresAnual() {
        return tasaInteresAnual;
    }
    public static void setTasaInteresAnual(BigDecimal nuevaTasa) {
        tasaInteresAnual = nuevaTasa;
        tasaInteresMensual = tasaInteresAnual.divide(BigDecimal.valueOf(12)).divide(BigDecimal.valueOf(100));

    }
    public int getId() {
        return id;
    }
    public LocalDateTime getFechaCreacion() {
        return fechaCreacion;
    }

    public BigDecimal getTasaInteresMensual(){
        return tasaInteresMensual;
    }

    public BigDecimal getInteresMensual(){
        return saldo.multiply(tasaInteresMensual).multiply(BigDecimal.valueOf(100));
    }

    public void retirar(BigDecimal saldoARetirar) {
        if (this.saldo.compareTo(saldoARetirar) >= 0) {
            this.saldo = saldo.subtract(saldoARetirar);
            System.out.println("Se retiraron: " + saldoARetirar + " el saldo actual es de: " + saldo);
        } else {
            System.out.println("No posee el saldo suficiente para realizar el retiro");
        }
    }

    public void depositar(BigDecimal saldoADepositar){
        this.saldo = saldo.add(saldoADepositar);
    }

    public Cuenta crearCuentaSimple(int idIngresado){
        return new Cuenta(idIngresado, BigDecimal.ZERO);
    }

    public String toString(){
        return "ID: " + this.id + " saldo: " + this.saldo + " Interes Mensual: " + this.getInteresMensual() + " Fecha de creacion de la cuenta: " + this.getFechaCreacion();
    }
}
