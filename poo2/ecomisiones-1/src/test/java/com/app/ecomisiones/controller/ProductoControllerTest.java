package com.app.ecomisiones.controller;

import com.app.ecomisiones.model.*;
import com.app.ecomisiones.service.Categoria.CategoriaServiceImpl;
import com.app.ecomisiones.service.Producto.ProductoServiceImpl;
import com.app.ecomisiones.utils.Utilidades;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.Authentication;
import org.springframework.ui.Model;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

public class ProductoControllerTest {

    @Mock
    private ProductoServiceImpl productoService;

    @Mock
    private CategoriaServiceImpl categoriaService;

    @Mock
    private Model modelo;

    @Mock
    private Authentication auth;

    @Mock
    private RedirectAttributes redirectAttributes;

    @InjectMocks
    private ProductoController productoController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testVerProducto() {
        int id = 1;
        Usuario usuario = mock(Usuario.class);
        Authentication auth = mock(Authentication.class);
        Model modelo = mock(Model.class);
        RedirectAttributes redirectAttributes = mock(RedirectAttributes.class);
        CategoriaServiceImpl categoriaService = mock(CategoriaServiceImpl.class);
        ProductoServiceImpl productoService = mock(ProductoServiceImpl.class);
        ProductoController productoController = new ProductoController();

        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(new ArrayList<>());

        Producto producto = new Producto();
        producto.setId(id);
        producto.setCategoria(new Categoria()); // Asegúrate de que el producto tenga una categoría
        producto.setImagenes(new HashSet<>()); // Asegúrate de que el producto tenga una lista de imágenes

        when(productoService.buscarPorId(id)).thenReturn(Optional.of(producto));
        when(productoService.buscarPorCategoria(any())).thenReturn(new ArrayList<>());
        when(Utilidades.convertir(any())).thenReturn(new ArrayList<>());

        Carrito carrito = mock(Carrito.class);
        when(usuario.getCarrito()).thenReturn(carrito);
        when(carrito.getDetalles()).thenReturn(new HashSet<>());

        String viewName = productoController.verProducto(id, modelo, auth, redirectAttributes);

        assertEquals("pages/vistaProducto", viewName);
        verify(modelo).addAttribute(eq("producto"), eq(producto));
        verify(modelo).addAttribute(eq("estaEnCarrito"), eq(false));
        verify(modelo).addAttribute(eq("imagenes"), any());
        verify(modelo).addAttribute(eq("relacionados"), any());
        verify(modelo).addAttribute(eq("categorias"), any());
        verify(modelo).addAttribute(eq("usuario"), eq(usuario));
        verify(modelo).addAttribute(eq("titulo"), eq(producto));
    }

    @Test
    public void testBuscarUltimosDisponibles() {
        when(categoriaService.obtenerTodo()).thenReturn(new ArrayList<>());
        when(productoService.buscarUltimosDisponibles()).thenReturn(new ArrayList<>());
        when(Utilidades.buscarCategorias(any())).thenReturn(new HashMap<>());
        when(Utilidades.convertir(any())).thenReturn(new ArrayList<>());

        String viewName = productoController.buscarUltimosDisponibles(modelo, auth, redirectAttributes);

        assertEquals("pages/busqueda", viewName);
        verify(modelo).addAttribute(eq("categorias"), any());
        verify(modelo).addAttribute(eq("usuario"), any());
        verify(modelo).addAttribute(eq("filtrados"), any());
        verify(modelo).addAttribute(eq("busqueda"), any());
        verify(modelo).addAttribute(eq("titulo"), any());
    }

    @Test
    public void testBuscarRecientes() {
        when(categoriaService.obtenerTodo()).thenReturn(new ArrayList<>());
        when(productoService.buscarRecientes()).thenReturn(new ArrayList<>());
        when(Utilidades.buscarCategorias(any())).thenReturn(new HashMap<>());
        when(Utilidades.convertir(any())).thenReturn(new ArrayList<>());

        String viewName = productoController.buscarRecientes(modelo, auth, redirectAttributes);

        assertEquals("pages/busqueda", viewName);
        verify(modelo).addAttribute(eq("categorias"), any());
        verify(modelo).addAttribute(eq("usuario"), any());
        verify(modelo).addAttribute(eq("filtrados"), any());
        verify(modelo).addAttribute(eq("busqueda"), any());
        verify(modelo).addAttribute(eq("titulo"), any());
    }

    @Test
    public void testBuscarMasVendidos() {
        when(categoriaService.obtenerTodo()).thenReturn(new ArrayList<>());
        when(productoService.buscarMasVendidos()).thenReturn(new ArrayList<>());
        when(Utilidades.buscarCategorias(any())).thenReturn(new HashMap<>());
        when(Utilidades.convertir(any())).thenReturn(new ArrayList<>());

        String viewName = productoController.buscarMasVendidos(modelo, auth, redirectAttributes);

        assertEquals("pages/busqueda", viewName);
        verify(modelo).addAttribute(eq("categorias"), any());
        verify(modelo).addAttribute(eq("usuario"), any());
        verify(modelo).addAttribute(eq("filtrados"), any());
        verify(modelo).addAttribute(eq("busqueda"), any());
        verify(modelo).addAttribute(eq("titulo"), any());
    }

    @Test
    public void testFiltrarProductos() {
        when(categoriaService.obtenerTodo()).thenReturn(new ArrayList<>());
        when(Utilidades.buscarCategorias(any())).thenReturn(new HashMap<>());
        when(Utilidades.convertir(any())).thenReturn(new ArrayList<>());

        String viewName = productoController.filtrarProductos("test", 1, 100.0f, 10.0f, redirectAttributes, modelo,
                auth);

        assertEquals("pages/busqueda", viewName);
        verify(modelo).addAttribute(eq("categorias"), any());
        verify(modelo).addAttribute(eq("usuario"), any());
        verify(modelo).addAttribute(eq("filtrados"), any());
        verify(modelo).addAttribute(eq("categoria"), any());
        verify(modelo).addAttribute(eq("precio"), any());
        verify(modelo).addAttribute(eq("descuento"), any());
        verify(modelo).addAttribute(eq("busqueda"), any());
        verify(modelo).addAttribute(eq("titulo"), any());
    }
}