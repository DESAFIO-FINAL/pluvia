package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Plantacoes;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PlantacoesRepository extends JpaRepository<Plantacoes, Long> {
}
