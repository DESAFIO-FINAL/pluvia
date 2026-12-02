package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Propriedade;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PropriedadeRepository extends JpaRepository<Propriedade, Long> {
}
