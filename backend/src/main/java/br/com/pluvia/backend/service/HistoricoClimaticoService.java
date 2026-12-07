package br.com.pluvia.backend.service;

import br.com.pluvia.backend.model.HistoricoClimatico;
import br.com.pluvia.backend.repository.HistoricoClimaticoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class HistoricoClimaticoService {

    private final HistoricoClimaticoRepository historicoClimaticoRepository;

    // Injeção de dependência via construtor
    public HistoricoClimaticoService(HistoricoClimaticoRepository historicoClimaticoRepository) {
        this.historicoClimaticoRepository = historicoClimaticoRepository;
    }

    // Listar todos os históricos climáticos
    public List<HistoricoClimatico> listarTodos() {
        return historicoClimaticoRepository.findAll();
    }

    // Buscar por ID
    public HistoricoClimatico buscarPorId(Integer id) {
        return historicoClimaticoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Histórico climático não encontrado com o ID: " + id));
    }

//    // Buscar histórico por propriedade e período (essencial para o cálculo hídrico)
//    public List<HistoricoClimatico> buscarPorPropriedadeEPeriodo(Integer idPropriedade, LocalDate inicio, LocalDate fim) {
//        return historicoClimaticoRepository.findByPropriedadeIdAndDataRegistroBetween(idPropriedade, inicio, fim);
//    }

    // Salvar um novo registro climático
    @Transactional
    public HistoricoClimatico salvar(HistoricoClimatico historicoClimatico) {
        return historicoClimaticoRepository.save(historicoClimatico);
    }

    // Atualizar um registro existente
    @Transactional
    public HistoricoClimatico atualizar(Integer id, HistoricoClimatico historicoAtualizado) {
        HistoricoClimatico historicoExistente = buscarPorId(id);

        historicoExistente.setDataRegistro(
                historicoAtualizado.getDataRegistro()
        );

        historicoExistente.setPrecipitacaoMm(
                historicoAtualizado.getPrecipitacaoMm()
        );

        historicoExistente.setTemperaturaMax(
                historicoAtualizado.getTemperaturaMax()
        );

        historicoExistente.setTemperaturaMin(
                historicoAtualizado.getTemperaturaMin()
        );

        historicoExistente.setEt0(
                historicoAtualizado.getEt0()
        );

        historicoExistente.setUmidadeSolo(
                historicoAtualizado.getUmidadeSolo()
        );

        historicoExistente.setPropriedade(
                historicoAtualizado.getPropriedade()
        );

        return historicoClimaticoRepository.save(historicoExistente);
    }

    // Deletar um registro
    @Transactional
    public void deletar(Integer id) {
        HistoricoClimatico historico = buscarPorId(id);
        historicoClimaticoRepository.delete(historico);
    }
}
