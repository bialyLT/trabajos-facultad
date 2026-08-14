package com.app.ecomisiones.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.model;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.view;
import java.util.Collections;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import com.app.ecomisiones.model.Almacen;
import com.app.ecomisiones.model.Categoria;
import com.app.ecomisiones.model.Producto;
import com.app.ecomisiones.service.Almacen.AlmacenServiceImpl;
import com.app.ecomisiones.service.Categoria.CategoriaServiceImpl;
import com.app.ecomisiones.service.Imagen.ImagenServiceImpl;
import com.app.ecomisiones.service.Pedido.PedidoServiceImpl;
import com.app.ecomisiones.service.Producto.ProductoServiceImpl;






@WebMvcTest(AdminController.class)
public class AdminControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Mock
    private ProductoServiceImpl productoService;

    @Mock
    private CategoriaServiceImpl categoriaService;

    @Mock
    private AlmacenServiceImpl almacenService;

    @Mock
    private ImagenServiceImpl imagenService;

    @Mock
    private PedidoServiceImpl pedidoService;

    @InjectMocks
    private AdminController adminController;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    @WithMockUser(roles = "Administrador")
    public void testVerAdmin() throws Exception {
        when(productoService.obtenerTodo()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/admin"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/admin/admin"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    @WithMockUser(roles = "Administrador")
    public void testVerPedidos() throws Exception {
        when(pedidoService.obtenerTodo()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/admin/verPedidos"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/admin/verPedidos"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("pedidos"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    @WithMockUser(roles = "Administrador")
    public void testVerProductos() throws Exception {
        when(productoService.obtenerTodo()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/admin/verProductos"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/admin/verProductos"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("productos"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    @WithMockUser(roles = "Administrador")
    public void testVerFormularioProducto() throws Exception {
        when(categoriaService.obtenerTodo()).thenReturn(Collections.emptyList());
        when(almacenService.obtenerTodo()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/admin/agregarProducto"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/admin/nuevoProducto"))
                .andExpect(model().attributeExists("categorias"))
                .andExpect(model().attributeExists("almacenes"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    @WithMockUser(roles = "Administrador")
    public void testAgregarProducto() throws Exception {
        Categoria categoria = new Categoria();
        Almacen almacen = new Almacen();
        Producto producto = new Producto();

        when(categoriaService.buscarPorId(1)).thenReturn(Optional.of(categoria));
        when(almacenService.buscarPorId(1)).thenReturn(Optional.of(almacen));
        when(productoService.guardar(producto)).thenReturn(producto);

        mockMvc.perform(post("/admin/agregarProducto")
                .param("nombre", "Producto Test")
                .param("descripcion", "Descripción del producto")
                .param("precio", "100.0")
                .param("descuento", "10.0")
                .param("peso", "1.0")
                .param("stock", "10")
                .param("categoria", "1")
                .param("almacen", "1"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/admin/verProductos"));
    }
}