package main

import (
	"bytes"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

// Direcciones de los grupos (nodos líderes)
const (
	grupoA = "http://localhost:11000" // Shard 0
	grupoB = "http://localhost:11100" // Shard 1
)

// getShard calcula hash(clave) % 2
func getShard(clave string) int {
	h := sha256.Sum256([]byte(clave))
	return int(h[len(h)-1]) % 2
}

// insertar envía un POST al grupo correspondiente
func insertar(clave, valor string) {
	shard := getShard(clave)
	data := map[string]string{clave: valor}
	jsonData, _ := json.Marshal(data)

	var url string
	if shard == 0 {
		url = grupoA + "/key"
		fmt.Println("[SHARD 0] Enviando a grupo A")
	} else {
		url = grupoB + "/key"
		fmt.Println("[SHARD 1] Enviando a grupo B")
	}

	resp, err := http.Post(url, "application/json", bytes.NewBuffer(jsonData))
	if err != nil {
		fmt.Println("Error al enviar POST:", err)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	fmt.Println("Respuesta:", string(body))
}

// leer realiza un GET en el grupo correspondiente
func leer(clave string) {
	shard := getShard(clave)
	var url string
	if shard == 0 {
		url = grupoA + "/key/" + clave
		fmt.Println("[SHARD 0] Leyendo desde grupo A")
	} else {
		url = grupoB + "/key/" + clave
		fmt.Println("[SHARD 1] Leyendo desde grupo B")
	}

	resp, err := http.Get(url)
	if err != nil {
		fmt.Println("Error al hacer GET:", err)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	fmt.Println("Respuesta:", string(body))
}

func main() {
	if len(os.Args) < 3 {
		fmt.Println("Uso: go run main.go [insertar|leer] clave [valor]")
		return
	}

	comando := os.Args[1]
	clave := os.Args[2]

	switch comando {
	case "insertar":
		if len(os.Args) < 4 {
			fmt.Println("Falta el valor")
			return
		}
		valor := os.Args[3]
		insertar(clave, valor)
	case "leer":
		leer(clave)
	default:
		fmt.Println("Comando no reconocido. Usá: insertar o leer")
	}
}
