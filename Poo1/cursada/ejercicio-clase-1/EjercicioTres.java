
import java.util.ArrayList;
import java.math.BigDecimal;

public class EjercicioTres {
    public static void main(String[] args) {
        ArrayList<Cuenta> cuentas = new ArrayList<>();
        Cuenta cuenta1 = new Cuenta(100, BigDecimal.ZERO);
        Cuenta cuenta2 = new Cuenta(101, BigDecimal.ZERO);
        Cuenta cuenta3 = new Cuenta(102, BigDecimal.ZERO);
        Cuenta cuenta4 = new Cuenta(103, BigDecimal.ZERO);
        Cuenta cuenta5 = new Cuenta(104, BigDecimal.ZERO);
        cuentas.add(cuenta1);
        cuentas.add(cuenta2);
        cuentas.add(cuenta3);
        cuentas.add(cuenta4);
        cuentas.add(cuenta5);
        System.out.println(cuentas);
    }
}
