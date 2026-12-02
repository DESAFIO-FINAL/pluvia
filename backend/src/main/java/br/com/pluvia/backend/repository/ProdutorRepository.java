package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Produtor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutorRepository extends JpaRepository<Produtor, Long> {
}
