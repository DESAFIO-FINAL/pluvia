package br.com.pluvia.backend.controller;

import br.com.pluvia.backend.model.Plantacao;
import br.com.pluvia.backend.service.PlantacaoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/plantacoes")
@CrossOrigin(origins = "*")
public class PlantacaoController {

    private final PlantacaoService plantacaoService;

    public PlantacaoController(PlantacaoService plantacaoService) {
        this.plantacaoService = plantacaoService;
    }

    @GetMapping
    public ResponseEntity<List<Plantacao>> listar() {
        return ResponseEntity.ok(plantacaoService.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Plantacao> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(plantacaoService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<Plantacao> cadastrar(@RequestBody Plantacao plantacao) {
        Plantacao salva = plantacaoService.salvar(plantacao);
        return ResponseEntity.status(HttpStatus.CREATED).body(salva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Plantacao> atualizar(@PathVariable Integer id, @RequestBody Plantacao plantacao) {
        return ResponseEntity.ok(plantacaoService.atualizar(id, plantacao));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        plantacaoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}