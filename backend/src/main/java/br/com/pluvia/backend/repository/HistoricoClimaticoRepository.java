package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.HistoricoClimatico;
import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;

@Repository
public interface HistoricoClimaticoRepository extends JpaRepository<HistoricoClimatico, Integer>{
}
