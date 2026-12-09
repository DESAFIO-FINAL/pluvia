package br.com.pluvia.backend.controller;

import br.com.pluvia.backend.model.Produtor;
import br.com.pluvia.backend.service.ProdutorService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/produtores")
@CrossOrigin(origins = "*")
public class ProdutorController {

    private final ProdutorService produtorService;

    public ProdutorController(ProdutorService produtorService) {
        this.produtorService = produtorService;
    }

    @GetMapping
    public ResponseEntity<List<Produtor>> listar() {
        return ResponseEntity.ok(produtorService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Produtor> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(produtorService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<Produtor> cadastrar(@RequestBody Produtor produtor) {
        Produtor salvo = produtorService.salvar(produtor);
        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Produtor> atualizar(@PathVariable Integer id, @RequestBody Produtor produtor) {
        return ResponseEntity.ok(produtorService.atualizar(id, produtor));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        produtorService.deletar(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/login")
    public ResponseEntity<Produtor> login(@RequestBody Map<String, String> credenciais) {
        Produtor produtor = produtorService.autenticar(
                credenciais.get("email"),
                credenciais.get("senha")
        );
        return ResponseEntity.ok(produtor);
    }
}