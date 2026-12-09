package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Produtor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProdutorRepository extends JpaRepository<Produtor, Integer> {
    Optional<Produtor> findByEmailAndSenha(String email, String senha);
}
