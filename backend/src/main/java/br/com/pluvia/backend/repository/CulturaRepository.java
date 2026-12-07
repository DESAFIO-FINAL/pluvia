package br.com.pluvia.backend.repository;

import br.com.pluvia.backend.model.Cultura;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CulturaRepository extends JpaRepository<Cultura,Integer> {
}
