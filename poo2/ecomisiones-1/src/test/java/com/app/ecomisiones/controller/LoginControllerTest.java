package com.app.ecomisiones.controller;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import com.app.ecomisiones.model.Usuario;
import com.app.ecomisiones.service.Carrito.CarritoServiceImpl;
import com.app.ecomisiones.service.Usuario.UsuarioServiceImpl;





public class LoginControllerTest {

    private MockMvc mockMvc;

    @Mock
    private UsuarioServiceImpl usuarioService;

    @Mock
    private CarritoServiceImpl carritoService;

    @InjectMocks
    private LoginController loginController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(loginController).build();
    }

    @Test
    public void testVerLogin() throws Exception {
        mockMvc.perform(get("/login"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/login"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    public void testVerLoginWithError() throws Exception {
        mockMvc.perform(get("/login").param("error", "true"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/login"))
                .andExpect(model().attributeExists("mensaje"))
                .andExpect(model().attribute("mensaje", "Error! La contraseña o el correo ingresado es inválido."));
    }

    @Test
    public void testVerLoginWithLogout() throws Exception {
        mockMvc.perform(get("/login").param("logout", "true"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/login"))
                .andExpect(model().attributeExists("mensaje"))
                .andExpect(model().attribute("mensaje", "Hecho! Has cerrado sesión correctamente."));
    }

    @Test
    public void testVerRegistro() throws Exception {
        mockMvc.perform(get("/registro"))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/registro"))
                .andExpect(model().attributeExists("titulo"));
    }

    @Test
    public void testRegistrarUsuario() throws Exception {
        Usuario usuario = new Usuario();
        when(usuarioService.guardar(any(Usuario.class))).thenReturn(usuario);
        when(carritoService.guardar(any())).thenReturn(null);
        when(usuarioService.modificar(any(Usuario.class))).thenReturn(usuario);

        mockMvc.perform(post("/registro").flashAttr("usuario", usuario))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/login"))
                .andExpect(flash().attributeExists("mensaje"))
                .andExpect(flash().attribute("mensaje", "Hecho! Tu cuenta se ha registrado correctamente."));
    }

    @Test
    public void testRegistrarUsuarioWithException() throws Exception {
        Usuario usuario = new Usuario();
        when(usuarioService.guardar(any(Usuario.class))).thenThrow(new RuntimeException("Error! El usuario ingresado es inválido."));

        mockMvc.perform(post("/registro").flashAttr("usuario", usuario))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/login"))
                .andExpect(flash().attributeExists("mensaje"))
                .andExpect(flash().attribute("mensaje", "Error! El usuario ingresado es inválido."));
    }
}