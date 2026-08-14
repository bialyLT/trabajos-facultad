package com.app.ecomisiones.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import java.util.Collections;
import java.util.Map;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.Authentication;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.ui.Model;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.app.ecomisiones.model.Sucursal;
import com.app.ecomisiones.model.Usuario;
import com.app.ecomisiones.service.Categoria.CategoriaServiceImpl;
import com.app.ecomisiones.service.DetalleCarrito.DetalleCarritoServiceImpl;
import com.app.ecomisiones.service.DetallePedido.DetallePedidoServiceImpl;
import com.app.ecomisiones.service.MedioDePago.MedioDePagoServiceImpl;
import com.app.ecomisiones.service.Pedido.PedidoServiceImpl;
import com.app.ecomisiones.service.Producto.ProductoServiceImpl;
import com.app.ecomisiones.service.Sucursal.SucursalServiceImpl;
import com.app.ecomisiones.model.Carrito;
import com.app.ecomisiones.model.MedioDePago;

public class PedidoControllerTest {

    private MockMvc mockMvc;

    @Mock
    private CategoriaServiceImpl categoriaService;

    @Mock
    private SucursalServiceImpl sucursalService;

    @Mock
    private ProductoServiceImpl productoService;

    @Mock
    private PedidoServiceImpl pedidoService;

    @Mock
    private DetallePedidoServiceImpl detalleCompraService;

    @Mock
    private MedioDePagoServiceImpl medioDePagoService;

    @Mock
    private DetalleCarritoServiceImpl detalleCarritoService;

    @Mock
    private Authentication auth;

    @Mock
    private Model model;

    @Mock
    private RedirectAttributes redirectAttributes;

    @InjectMocks
    private PedidoController pedidoController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(pedidoController).build();
    }

    @Test
    public void testVerMisPedidos() throws Exception {
        Usuario usuario = new Usuario();
        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/pedido/misPedidos").principal(auth))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/perfil/misPedidos"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("categorias"))
                .andExpect(model().attributeExists("compras"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    public void testVerFormularioPedido() throws Exception {
        Usuario usuario = mock(Usuario.class);
        Carrito carrito = mock(Carrito.class);
        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(Collections.emptyList());
        when(medioDePagoService.obtenerTodo()).thenReturn(Collections.emptyList());
        when(sucursalService.obtenerTodo()).thenReturn(Collections.emptyList());
        when(usuario.getCarrito()).thenReturn(carrito);
        when(carrito.getDetalles()).thenReturn(Collections.emptySet());

        mockMvc.perform(get("/pedido/preparar").principal(auth))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/caja"))
                .andExpect(model().attributeExists("detalles"))
                .andExpect(model().attributeExists("categorias"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("mediosPago"))
                .andExpect(model().attributeExists("sucursales"))
                .andExpect(model().attributeExists("total"))
                .andExpect(model().attributeExists("costoEnvio"))
                .andExpect(model().attributeExists("diasEspera"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    public void testAgregarPedido() throws Exception {
        Usuario usuario = new Usuario();
        when(auth.getPrincipal()).thenReturn(usuario);
        when(sucursalService.buscarPorId(anyInt())).thenReturn(java.util.Optional.of(new Sucursal()));
        when(medioDePagoService.buscarPorId(anyInt())).thenReturn(java.util.Optional.of(new MedioDePago()));

        mockMvc.perform(post("/pedido/agregar")
                .param("sucursal", "1")
                .param("medioPago", "1")
                .param("total", "100.0")
                .param("costoEnvio", "10.0")
                .param("diasEspera", "2")
                .principal(auth))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/inicio"));
    }

    @Test
    public void testCalcularEnvio() throws Exception {
        Usuario usuario = mock(Usuario.class);
        Sucursal sucursal = mock(Sucursal.class);
        PedidoController pedidoControllerSpy = spy(new PedidoController());

        when(auth.getPrincipal()).thenReturn(usuario);
        when(sucursalService.buscarPorId(anyInt())).thenReturn(Optional.of(sucursal));
        doReturn(Map.of(10.0, 5)).when(pedidoControllerSpy).calcularCostoYDiasDeEsperaPorCarrito(any(Usuario.class),
                any(Sucursal.class));

        mockMvc = MockMvcBuilders.standaloneSetup(pedidoControllerSpy).build();

        mockMvc.perform(get("/pedido/calcularEnvio")
                .param("sucursalId", "1")
                .principal(auth))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.costoEnvio").value(10.0))
                .andExpect(jsonPath("$.diasEspera").value(5));
    }
}