package com.app.ecomisiones.controller;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import java.util.Arrays;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.ui.Model;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import com.app.ecomisiones.model.Categoria;
import com.app.ecomisiones.model.MedioDePago;
import com.app.ecomisiones.model.Sucursal;
import com.app.ecomisiones.model.Usuario;
import com.app.ecomisiones.service.Categoria.CategoriaServiceImpl;
import com.app.ecomisiones.service.MedioDePago.MedioDePagoServiceImpl;
import com.app.ecomisiones.service.Sucursal.SucursalServiceImpl;
import com.app.ecomisiones.service.Usuario.UsuarioServiceImpl;






public class UsuarioControllerTest {

    private MockMvc mockMvc;

    @Mock
    private UsuarioServiceImpl usuarioService;

    @Mock
    private CategoriaServiceImpl categoriaService;

    @Mock
    private SucursalServiceImpl sucursalService;

    @Mock
    private MedioDePagoServiceImpl medioDePagoService;

    @Mock
    private Model model;

    @Mock
    private Authentication auth;

    @Mock
    private RedirectAttributes redirectAttributes;

    @InjectMocks
    private UsuarioController usuarioController;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(usuarioController).build();
    }

    @Test
    public void testVerPerfil() throws Exception {
        Usuario usuario = new Usuario();
        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(Arrays.asList(new Categoria()));
        when(sucursalService.obtenerTodo()).thenReturn(Arrays.asList(new Sucursal()));
        when(medioDePagoService.obtenerTodo()).thenReturn(Arrays.asList(new MedioDePago()));

        mockMvc.perform(get("/usuario/verPerfil").principal(auth))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/perfil/verPerfil"))
                .andExpect(model().attributeExists("categorias", "sucursales", "mediosDePagos", "usuario", "titulo"));
    }

    @Test
    public void testModificarPerfil() throws Exception {
        Usuario usuario = new Usuario();
        when(usuarioService.buscarPorId(anyInt())).thenReturn(Optional.of(usuario));
        when(sucursalService.buscarPorId(anyInt())).thenReturn(Optional.of(new Sucursal()));
        when(medioDePagoService.buscarPorId(anyInt())).thenReturn(Optional.of(new MedioDePago()));
        when(usuarioService.modificar(any(Usuario.class))).thenReturn(usuario);

        mockMvc.perform(post("/usuario/modificar/1")
                .param("nombre", "John")
                .param("apellido", "Doe")
                .param("correo", "john.doe@example.com")
                .param("telefono", "123456789")
                .param("sucursal", "1")
                .param("medioPago", "1"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/usuario/verPerfil"))
                .andExpect(flash().attributeExists("mensaje"));
    }

    @Test
    public void testVerFormularioCambiarContrasena() throws Exception {
        Usuario usuario = new Usuario();
        when(auth.getPrincipal()).thenReturn(usuario);
        when(categoriaService.obtenerTodo()).thenReturn(Arrays.asList(new Categoria()));

        mockMvc.perform(get("/usuario/cambiarContrasena").principal(auth))
                .andExpect(status().isOk())
                .andExpect(view().name("pages/perfil/cambiarContrasena"))
                .andExpect(model().attributeExists("categorias", "usuario", "titulo"));
    }

    @Test
    public void testCambiarContrasena() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setPassword(new BCryptPasswordEncoder().encode("actualPassword"));
        when(usuarioService.buscarPorId(anyInt())).thenReturn(Optional.of(usuario));
        when(usuarioService.modificar(any(Usuario.class))).thenReturn(usuario);

        mockMvc.perform(post("/usuario/cambiarContrasena/1")
                .param("actual", "actualPassword")
                .param("nueva", "newPassword")
                .param("nuevaRepetida", "newPassword"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/usuario/cambiarContrasena"))
                .andExpect(flash().attributeExists("mensaje"));
    }
}