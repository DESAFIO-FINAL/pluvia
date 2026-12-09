package br.com.pluvia.backend.service;

import br.com.pluvia.backend.model.Produtor;
import br.com.pluvia.backend.repository.ProdutorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProdutorService {

    private final ProdutorRepository produtorRepository;

    // Injeção de dependência via construtor
    public ProdutorService(ProdutorRepository produtorRepository) {
        this.produtorRepository = produtorRepository;
    }

    // Listar todos os produtores
    public List<Produtor> listarTodos() {
        return produtorRepository.findAll();
    }

    // Buscar produtor por ID (com tratamento caso não exista)
    public Produtor buscarPorId(Integer id) {
        return produtorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produtor não encontrado com o ID: " + id));
    }

    // Salvar um novo produtor
    @Transactional
    public Produtor salvar(Produtor produtor) {
        // Aqui você pode adicionar regras de negócio, como verificar se o CPF/CNPJ já existe
        return produtorRepository.save(produtor);
    }

    // Atualizar um produtor existente
    @Transactional
    public Produtor atualizar(Integer id, Produtor produtorAtualizado) {
        Produtor produtorExistente = buscarPorId(id);

        produtorExistente.setNome(produtorAtualizado.getNome());
        produtorExistente.setEmail(produtorAtualizado.getEmail());
        produtorExistente.setSenha(produtorAtualizado.getSenha());
        produtorExistente.setNumTel(produtorAtualizado.getNumTel());

        return produtorRepository.save(produtorExistente);
    }

    //LOGIN AUTENTICAR
    public Produtor autenticar(String email, String senha) {
        return produtorRepository.findByEmailAndSenha(email, senha)
                .orElseThrow(() -> new RuntimeException("E-mail ou senha inválidos."));
    }

    // Deletar um produtor
    @Transactional
    public void deletar(Integer id) {
        Produtor produtor = buscarPorId(id);
        produtorRepository.delete(produtor);
    }
}

