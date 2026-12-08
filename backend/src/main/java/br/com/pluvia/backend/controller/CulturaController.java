package br.com.pluvia.backend.controller;

import br.com.pluvia.backend.model.Cultura;
import br.com.pluvia.backend.service.CulturaService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/culturas")
@CrossOrigin(origins = "*")
public class CulturaController {

    private final CulturaService culturaService;

    public CulturaController(CulturaService culturaService) {
        this.culturaService = culturaService;
    }

    @GetMapping
    public ResponseEntity<List<Cultura>> listar() {
        return ResponseEntity.ok(culturaService.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cultura> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(culturaService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<Cultura> cadastrar(@RequestBody Cultura cultura) {
        Cultura salva = culturaService.salvar(cultura);
        return ResponseEntity.status(HttpStatus.CREATED).body(salva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Cultura> atualizar(@PathVariable Integer id, @RequestBody Cultura cultura) {
        return ResponseEntity.ok(culturaService.atualizar(id, cultura));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        culturaService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}