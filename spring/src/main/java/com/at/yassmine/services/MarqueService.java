package com.at.yassmine.services;

import com.at.yassmine.entity.Marque;
import com.at.yassmine.repository.MarqueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarqueService {

    @Autowired
    private MarqueRepository repo;

    // Récupérer toutes les marques
    public List<Marque> getAll() {
        return repo.findAll();
    }

    // Ajouter ou mettre à jour une marque
    public Marque save(Marque m) {
        return repo.save(m);
    }

    // Supprimer une marque par son ID
    public void delete(Long id) {
        repo.deleteById(id);
    }
}