package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.CalculoHidrico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CalculoHidricoRepository extends JpaRepository<CalculoHidrico, Integer> {
}
