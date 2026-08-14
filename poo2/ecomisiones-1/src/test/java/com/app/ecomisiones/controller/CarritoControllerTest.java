package com.app.ecomisiones.controller;

import com.app.ecomisiones.model.Carrito;
import com.app.ecomisiones.model.DetalleCarrito;
import com.app.ecomisiones.model.Producto;
import com.app.ecomisiones.model.Usuario;
import com.app.ecomisiones.service.Carrito.CarritoServiceImpl;
import com.app.ecomisiones.service.Categoria.CategoriaServiceImpl;
import com.app.ecomisiones.service.DetalleCarrito.DetalleCarritoServiceImpl;
import com.app.ecomisiones.service.Producto.ProductoServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.Authentication;
import org.springframework.ui.Model;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.ArrayList;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

public class CarritoControllerTest {

    @Mock
    private DetalleCarritoServiceImpl detalleCarritoService;

    @Mock
    private ProductoServiceImpl productoService;

    @Mock
    private CategoriaServiceImpl categoriaService;

    @Mock
    private CarritoServiceImpl carritoService;

    @Mock
    private Model model;

    @Mock
    private Authentication auth;

    @Mock
    private RedirectAttributes redirectAttributes;

    @InjectMocks
    private CarritoController carritoController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testVerCarrito() {
        // Mock de Usuario y su carrito
        Usuario usuario = mock(Usuario.class);
        Carrito carrito = mock(Carrito.class);

        // Configuración de los mocks
        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(new ArrayList<>());
        when(usuario.getCarrito()).thenReturn(carrito);
        when(carrito.calcularTotal()).thenReturn(100.0); // Total del carrito

        // Llamada al método del controlador
        String viewName = carritoController.verCarrito(model, auth, redirectAttributes);

        // Verificaciones
        assertEquals("pages/carrito", viewName);
        verify(model).addAttribute(eq("usuario"), eq(usuario));
        verify(model).addAttribute(eq("categorias"), any());
        verify(model).addAttribute(eq("carrito"), eq(carrito));
        verify(model).addAttribute(eq("total"), eq(100.0));
        verify(model).addAttribute(eq("titulo"), eq("Carrito de compras"));
    }

    @Test
    public void testAgregarProductoAlCarrito() {
        // Mock de Usuario, Producto y Carrito
        Usuario usuario = mock(Usuario.class);
        Producto producto = mock(Producto.class);
        Carrito carrito = mock(Carrito.class);

        // Configuración de los mocks
        when(auth.getPrincipal()).thenReturn(usuario);
        when(productoService.buscarPorId(anyInt())).thenReturn(Optional.of(producto));
        when(usuario.getCarrito()).thenReturn(carrito);
        when(producto.getStock()).thenReturn(10);

        // Llamada al método del controlador
        String viewName = carritoController.agregarProductoAlCarrito(1, 2, auth, redirectAttributes);

        // Verificaciones
        assertEquals("redirect:/producto/ver/1", viewName);
        verify(detalleCarritoService).guardar(any(DetalleCarrito.class));
        verify(carrito).agregarDetalle(any(DetalleCarrito.class));
        verify(producto).setStock(8); // 10 - 2 = 8
        verify(productoService).modificar(producto);
        verify(carritoService).modificar(carrito);
        verify(redirectAttributes).addFlashAttribute("mensaje",
                "Hecho! El producto se ha agregado al carrito correctamente.");
    }

    @Test
    public void testEliminarProductoDelCarrito() {
        // Mock de Usuario, Producto, Carrito y DetalleCarrito
        Usuario usuario = mock(Usuario.class);
        Producto producto = mock(Producto.class);
        Carrito carrito = mock(Carrito.class);
        DetalleCarrito detalle = mock(DetalleCarrito.class);

        // Configuración de los mocks
        when(auth.getPrincipal()).thenReturn(usuario);
        when(productoService.buscarPorId(anyInt())).thenReturn(Optional.of(producto));
        when(usuario.getCarrito()).thenReturn(carrito);
        when(carrito.getDetalles()).thenReturn(Set.of(detalle));
        when(detalle.getProducto()).thenReturn(producto);
        when(producto.getId()).thenReturn(1);
        when(detalle.getCantidad()).thenReturn(2);

        // Llamada al método del controlador
        String viewName = carritoController.eliminarProductoDelCarrito(1, "carrito", auth, redirectAttributes);

        // Verificaciones
        assertEquals("redirect:/carrito/ver", viewName);
        verify(detalle).marcarInactivo();
        verify(detalleCarritoService).borrar(detalle);
        verify(producto).setStock(2); // Suponiendo que la cantidad del detalle es 2
        verify(productoService).modificar(producto);
        verify(carritoService).modificar(carrito);
        verify(redirectAttributes).addFlashAttribute(eq("mensaje"),
                eq("Hecho! El producto se ha eliminado del carrito correctamente."));
    }
}