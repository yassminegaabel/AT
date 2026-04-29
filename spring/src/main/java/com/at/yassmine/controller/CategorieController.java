package com.at.yassmine.controller;

import com.at.yassmine.entity.Categorie;
import com.at.yassmine.services.CategorieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categories")
public class CategorieController {

    @Autowired
    private CategorieService service;

    @GetMapping
    public List<Categorie> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Categorie add(@RequestBody Categorie c) {
        return service.save(c);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}