package br.com.pluvia.backend.service;

import br.com.pluvia.backend.model.Propriedade;
import br.com.pluvia.backend.repository.PropriedadeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PropriedadeService {

    private final PropriedadeRepository propriedadeRepository;

    // Injeção de dependência via construtor
    public PropriedadeService(PropriedadeRepository propriedadeRepository) {
        this.propriedadeRepository = propriedadeRepository;
    }

    // Listar todas as propriedades cadastradas
    public List<Propriedade> listarTodas() {
        return propriedadeRepository.findAll();
    }

    // Buscar propriedade por ID (com tratamento de exceção caso não exista)
    public Propriedade buscarPorId(Integer id) {
        return propriedadeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Propriedade não encontrada com o ID: " + id));
    }

    // Salvar uma nova propriedade
    @Transactional
    public Propriedade salvar(Propriedade propriedade) {
        // Regras de negócio adicionais podem ser inseridas aqui
        return propriedadeRepository.save(propriedade);
    }

    // Atualizar uma propriedade existente
    @Transactional
    public Propriedade atualizar(Integer id, Propriedade propriedadeAtualizada) {
        Propriedade propriedadeExistente = buscarPorId(id);

        propriedadeExistente.setNome(propriedadeAtualizada.getNome());
        propriedadeExistente.setMunicipio(propriedadeAtualizada.getMunicipio());
        propriedadeExistente.setEstado(propriedadeAtualizada.getEstado());
        propriedadeExistente.setLatitude(propriedadeAtualizada.getLatitude());
        propriedadeExistente.setLongitude(propriedadeAtualizada.getLongitude());
        propriedadeExistente.setAreaTotalHectares(propriedadeAtualizada.getAreaTotalHectares());
        propriedadeExistente.setModuloFiscalHectares(propriedadeAtualizada.getModuloFiscalHectares());
        propriedadeExistente.setProdutor(propriedadeAtualizada.getProdutor());

        return propriedadeRepository.save(propriedadeExistente);
    }

    // Deletar uma propriedade
    @Transactional
    public void deletar(Integer id) {
        Propriedade propriedade = buscarPorId(id);
        propriedadeRepository.delete(propriedade);
    }
}
