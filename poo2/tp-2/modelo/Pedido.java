package modelo;

import java.util.Date;

public class Pedido {
    private int id;
    private EstadoPedido estado;
    private Date horaCreacion;

    public Pedido() {
    }

    public Pedido(EstadoPedido estado, Date horaCreacion) {
        this.estado = estado;
        this.horaCreacion = horaCreacion;
    }

    public int getId() {
        return id;
    }

    public EstadoPedido getEstado() {
        return estado;
    }

    public void setEstado(EstadoPedido estado) {
        this.estado = estado;
    }

    public Date getHoraCreacion() {
        return horaCreacion;
    }

    public void setHoraCreacion(Date horaCreacion) {
        this.horaCreacion = horaCreacion;
    }

    @Override
    public String toString() {
        return "Pedido con estado: " + estado + ", hora de creacion: " + horaCreacion;
    }

}