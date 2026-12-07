package br.com.pluvia.backend.service;

import br.com.pluvia.backend.model.Cultura;
import br.com.pluvia.backend.repository.CulturaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CulturaService {

    private final CulturaRepository culturaRepository;

    // Injeção de dependência via construtor
    public CulturaService(CulturaRepository culturaRepository) {
        this.culturaRepository = culturaRepository;
    }

    // Listar todas as culturas cadastradas
    public List<Cultura> listarTodas() {
        return culturaRepository.findAll();
    }

    // Buscar cultura por ID (Integer, conforme definido na entidade)
    public Cultura buscarPorId(Integer id) {
        return culturaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cultura não encontrada com o ID: " + id));
    }

    // Salvar uma nova cultura
    @Transactional
    public Cultura salvar(Cultura cultura) {
        // Como o atributo 'nome' é unique = true no banco,
        // você pode validar se já existe antes de salvar, se desejar.
        return culturaRepository.save(cultura);
    }

    // Atualizar uma cultura existente
    @Transactional
    public Cultura atualizar(Integer id, Cultura culturaAtualizada) {
        Cultura culturaExistente = buscarPorId(id);

        culturaExistente.setNome(culturaAtualizada.getNome());
        culturaExistente.setKcReferencia(culturaAtualizada.getKcReferencia());

        return culturaRepository.save(culturaExistente);
    }

    // Deletar uma cultura
    @Transactional
    public void deletar(Integer id) {
        Cultura cultura = buscarPorId(id);
        culturaRepository.delete(cultura);
    }
}