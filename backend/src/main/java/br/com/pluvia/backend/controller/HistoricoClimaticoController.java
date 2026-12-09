package br.com.pluvia.backend.controller;

import br.com.pluvia.backend.model.HistoricoClimatico;
import br.com.pluvia.backend.service.HistoricoClimaticoService;
import br.com.pluvia.backend.service.OpenMeteoService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/historicos-climaticos")
@CrossOrigin(origins = "*")
public class HistoricoClimaticoController {

    private final HistoricoClimaticoService historicoService;
    private final OpenMeteoService openMeteoService;

    public HistoricoClimaticoController(HistoricoClimaticoService historicoService,
                                        OpenMeteoService openMeteoService) {
        this.historicoService = historicoService;
        this.openMeteoService = openMeteoService;
    }

    @PostMapping("/sincronizar/{idPropriedade}")
    public ResponseEntity<List<HistoricoClimatico>> sincronizarComOpenMeteo(
            @PathVariable Integer idPropriedade,
            @RequestParam(defaultValue = "7") int dias) {
        return ResponseEntity.ok(openMeteoService.sincronizarPrevisao(idPropriedade, dias));
    }

    @PostMapping("/sincronizar-historico/{idPropriedade}")
    public ResponseEntity<List<HistoricoClimatico>> sincronizarHistoricoPassado(
            @PathVariable Integer idPropriedade,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return ResponseEntity.ok(openMeteoService.sincronizarHistoricoPassado(idPropriedade, inicio, fim));
    }

    @GetMapping
    public ResponseEntity<List<HistoricoClimatico>> listar() {
        return ResponseEntity.ok(historicoService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<HistoricoClimatico> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(historicoService.buscarPorId(id));
    }

    @GetMapping("/propriedade/{idPropriedade}")
    public ResponseEntity<List<HistoricoClimatico>> buscarPorPropriedadeEPeriodo(
            @PathVariable Integer idPropriedade,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return ResponseEntity.ok(historicoService.buscarPorPropriedadeEPeriodo(idPropriedade, inicio, fim));
    }

    @PostMapping
    public ResponseEntity<HistoricoClimatico> cadastrar(@RequestBody HistoricoClimatico historico) {
        HistoricoClimatico salvo = historicoService.salvar(historico);
        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<HistoricoClimatico> atualizar(@PathVariable Long id, @RequestBody HistoricoClimatico historico) {
        return ResponseEntity.ok(historicoService.atualizar(id, historico));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        historicoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}