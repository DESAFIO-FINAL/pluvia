package br.com.pluvia.backend.controller;

import br.com.pluvia.backend.model.Propriedade;
import br.com.pluvia.backend.service.PropriedadeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/propriedades")
@CrossOrigin(origins = "*")
public class PropriedadeController {

    private final PropriedadeService propriedadeService;

    public PropriedadeController(PropriedadeService propriedadeService) {
        this.propriedadeService = propriedadeService;
    }

    @GetMapping
    public ResponseEntity<List<Propriedade>> listar() {
        return ResponseEntity.ok(propriedadeService.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Propriedade> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(propriedadeService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<Propriedade> cadastrar(@RequestBody Propriedade propriedade) {
        Propriedade salva = propriedadeService.salvar(propriedade);
        return ResponseEntity.status(HttpStatus.CREATED).body(salva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Propriedade> atualizar(@PathVariable Integer id, @RequestBody Propriedade propriedade) {
        return ResponseEntity.ok(propriedadeService.atualizar(id, propriedade));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        propriedadeService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}