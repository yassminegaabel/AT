package com.at.yassmine.services;

import com.at.yassmine.entity.Categorie;
import com.at.yassmine.repository.CategorieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategorieService {

    @Autowired
    private CategorieRepository repo;

    public List<Categorie> getAll() {
        return repo.findAll();
    }

    public Categorie save(Categorie c) {
        return repo.save(c);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}