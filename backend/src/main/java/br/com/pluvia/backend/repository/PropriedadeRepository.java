package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Propriedade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PropriedadeRepository extends JpaRepository<Propriedade, Integer> {
}
