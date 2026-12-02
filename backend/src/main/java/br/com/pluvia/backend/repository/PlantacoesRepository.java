package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Plantacoes;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlantacoesRepository extends JpaRepository<Plantacoes, Long> {
}
