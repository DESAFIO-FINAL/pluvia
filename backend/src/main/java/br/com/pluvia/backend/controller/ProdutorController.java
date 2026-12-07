package br.com.pluvia.backend.controller;
import java.util.List;
import br.com.pluvia.backend.model.Produtor;
import br.com.pluvia.backend.repository.ProdutorRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/produtores")
public class ProdutorController {

    private final ProdutorRepository produtorRepository;

    public ProdutorController(ProdutorRepository produtorRepository) {
        this.produtorRepository = produtorRepository;
    }

    @GetMapping
    public List<Produtor> listar(){
        return produtorRepository.findAll();
    }

    @GetMapping("/{id}")
    public Produtor buscarPorId(@PathVariable Integer id) {
        return produtorRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Produtor cadastrar(@RequestBody Produtor produtor) {
        return produtorRepository.save(produtor);
    }

    @PutMapping("/{id}")
    public Produtor atualizar(@PathVariable Integer id, @RequestBody Produtor produtor) {
        produtor.setIdProdutor(id);
        return produtorRepository.save(produtor);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Integer id) {
        produtorRepository.deleteById(id);
    }
}