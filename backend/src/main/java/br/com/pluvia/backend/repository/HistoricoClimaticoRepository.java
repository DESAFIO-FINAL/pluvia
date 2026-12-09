package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.HistoricoClimatico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface HistoricoClimaticoRepository extends JpaRepository<HistoricoClimatico, Long> {

    List<HistoricoClimatico> findByPropriedadeIdPropriedadeAndDataRegistroBetween(
            Integer idPropriedade, LocalDate inicio, LocalDate fim);

    Optional<HistoricoClimatico> findByPropriedadeIdPropriedadeAndDataRegistro(
            Integer idPropriedade, LocalDate dataRegistro);
}