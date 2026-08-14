package com.app.ecomisiones.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.model;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.view;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.Authentication;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.ui.Model;
import com.app.ecomisiones.model.Categoria;
import com.app.ecomisiones.model.Producto;
import com.app.ecomisiones.model.Usuario;
import com.app.ecomisiones.service.Categoria.CategoriaServiceImpl;
import com.app.ecomisiones.service.Producto.ProductoServiceImpl;
import com.app.ecomisiones.utils.Utilidades;






public class InicioControllerTest {

    private MockMvc mockMvc;

    @Mock
    private CategoriaServiceImpl categoriaService;

    @Mock
    private ProductoServiceImpl productoService;

    @Mock
    private Authentication auth;

    @Mock
    private Model model;

    @InjectMocks
    private InicioController inicioController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(inicioController).build();
    }

    @Test
    public void testVerInicio() throws Exception {
        Usuario usuario = new Usuario();
        List<Categoria> categoriasList = new ArrayList<>();
        List<Producto> productosDestacados = new ArrayList<>();
        List<Producto> productosRecientes = new ArrayList<>();

        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(categoriasList);
        when(productoService.buscarMasVendidos()).thenReturn(productosDestacados);
        when(productoService.buscarRecientes()).thenReturn(productosRecientes);
        when(Utilidades.limitar(productosDestacados, 5)).thenReturn(productosDestacados);
        when(Utilidades.limitar(productosRecientes, 5)).thenReturn(productosRecientes);

        mockMvc.perform(get("/inicio"))
                .andExpect(status().isOk())
                .andExpect(view().name("index"))
                .andExpect(model().attributeExists("categorias"))
                .andExpect(model().attributeExists("destacados"))
                .andExpect(model().attributeExists("recientes"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    public void testVerAcercaDe() throws Exception {
        Usuario usuario = new Usuario();

        when(auth.getPrincipal()).thenReturn(usuario);

        mockMvc.perform(get("/acercaDe"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/acercaDe"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    public void testVerError() throws Exception {
        Usuario usuario = new Usuario();

        when(auth.getPrincipal()).thenReturn(usuario);

        mockMvc.perform(get("/error"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/error"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("titulo"));
    }
}