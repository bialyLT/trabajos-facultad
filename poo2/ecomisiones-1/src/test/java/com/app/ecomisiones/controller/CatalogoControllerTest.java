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
import com.app.ecomisiones.model.Usuario;
import com.app.ecomisiones.service.Categoria.CategoriaServiceImpl;






public class CatalogoControllerTest {

    private MockMvc mockMvc;

    @Mock
    private CategoriaServiceImpl categoriaService;

    @Mock
    private Authentication auth;

    @Mock
    private Model model;

    @InjectMocks
    private CatalogoController catalogoController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(catalogoController).build();
    }

    @Test
    public void testVerCatalogo() throws Exception {
        Usuario usuario = new Usuario();
        List<Categoria> categoriasList = new ArrayList<>();
        Categoria categoria1 = new Categoria();
        categoria1.setNombre("Categoria 1");
        Categoria categoria2 = new Categoria();
        categoria2.setNombre("Categoria 2");
        categoriasList.add(categoria1);
        categoriasList.add(categoria2);

        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(categoriasList);

        mockMvc.perform(get("/catalogo/ver").principal(auth))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/catalogo"))
                .andExpect(model().attributeExists("usuario"))
                .andExpect(model().attributeExists("categorias"))
                .andExpect(model().attributeExists("titulo"));
    }
}