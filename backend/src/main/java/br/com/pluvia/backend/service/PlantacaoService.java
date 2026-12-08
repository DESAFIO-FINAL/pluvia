
package br.com.pluvia.backend.service;

import br.com.pluvia.backend.model.Plantacao;
import br.com.pluvia.backend.repository.PlantacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PlantacaoService {

    private final PlantacaoRepository plantacaoRepository;

    // Injeção de dependência via construtor
    public PlantacaoService(PlantacaoRepository plantacaoRepository) {
        this.plantacaoRepository = plantacaoRepository;
    }

    // Listar todas as plantações
    public List<Plantacao> listarTodas() {
        return plantacaoRepository.findAll();
    }

    // Buscar plantação por ID (com tratamento caso não exista)
    public Plantacao buscarPorId(Integer id) {
        return plantacaoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plantação não encontrada com o ID: " + id));
    }

    // Salvar uma nova plantação
    @Transactional
    public Plantacao salvar(Plantacao plantacao) {
        // Validações de negócio podem entrar aqui (ex: verificar se a área é maior que zero)
        return plantacaoRepository.save(plantacao);
    }

    // Atualizar uma plantação existente
    @Transactional
    public Plantacao atualizar(Integer id, Plantacao plantacaoAtualizada) {
        Plantacao plantacaoExistente = buscarPorId(id);

        plantacaoExistente.setArea_ocupada_hectares(plantacaoAtualizada.getArea_ocupada_hectares());
        plantacaoExistente.setPropriedade(plantacaoAtualizada.getPropriedade());
        plantacaoExistente.setCultura(plantacaoAtualizada.getCultura());

        return plantacaoRepository.save(plantacaoExistente);
    }

    // Deletar uma plantação
    @Transactional
    public void deletar(Integer id) {
        Plantacao plantacao = buscarPorId(id);
        plantacaoRepository.delete(plantacao);
    }
}
