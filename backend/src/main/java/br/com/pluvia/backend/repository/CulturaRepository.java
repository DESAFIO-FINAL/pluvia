package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Cultura;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CulturaRepository extends JpaRepository<Cultura,Long> {
}
