package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.HistoricoClimatico;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HistoricoClimaticoRepository extends JpaRepository<HistoricoClimatico, Long>{
}
