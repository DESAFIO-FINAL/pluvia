package br.com.pluvia.backend.controller;

import br.com.pluvia.backend.dto.ResultadoAnaliseHidricaDTO;
import br.com.pluvia.backend.model.CalculoHidrico;
import br.com.pluvia.backend.repository.CalculoHidricoRepository;
import br.com.pluvia.backend.service.CalculoHidricoService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/calculos-hidricos")
@CrossOrigin(origins = "*")
public class CalculoHidricoController {

    private final CalculoHidricoRepository calculoRepository;
    private final CalculoHidricoService calculoService;

    public CalculoHidricoController(CalculoHidricoRepository calculoRepository,
                                    CalculoHidricoService calculoService) {
        this.calculoRepository = calculoRepository;
        this.calculoService = calculoService;
    }

    @GetMapping
    public ResponseEntity<List<CalculoHidrico>> listar() {
        return ResponseEntity.ok(calculoRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CalculoHidrico> buscarPorId(@PathVariable Long id) {
        CalculoHidrico calculo = calculoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cálculo hídrico não encontrado com ID: " + id));
        return ResponseEntity.ok(calculo);
    }

    @PostMapping("/processar")
    public ResponseEntity<ResultadoAnaliseHidricaDTO> processarCalculo(
            @RequestParam Integer idPlantacao,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        ResultadoAnaliseHidricaDTO resultado = calculoService.calcularEProcessar(idPlantacao, inicio, fim);
        return ResponseEntity.status(HttpStatus.CREATED).body(resultado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        calculoRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}