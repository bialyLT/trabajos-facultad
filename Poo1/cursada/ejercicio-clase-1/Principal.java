import java.math.BigDecimal;

public class Principal {
    public static void main(String[] args) {
        Cuenta cuenta1 = new Cuenta(1122, BigDecimal.valueOf(20000));
        cuenta1.setTasaInteresAnual(BigDecimal.valueOf(0.045));
        cuenta1.retirar(BigDecimal.valueOf(2500));
        cuenta1.depositar(BigDecimal.valueOf(3000));
        System.out.println(cuenta1.toString());
        Cuenta cuentaDefault = new Cuenta(2234, BigDecimal.ZERO);
        System.out.println(cuentaDefault.toString());
    }
}