package com.at.yassmine.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.at.yassmine.entity.Marque;
import com.at.yassmine.services.MarqueService;

@RestController
@RequestMapping("/marques")
@CrossOrigin("*") // Utile si vous connectez un front-end (Angular/React) plus tard
public class MarqueController {

    @Autowired
    private MarqueService service;

    // GET http://localhost:8080/marques
    @GetMapping
    public List<Marque> getAll() {
        return service.getAll();
    }

    // POST http://localhost:8080/marques
    @PostMapping
    public Marque add(@RequestBody Marque m) {
        return service.save(m);
    }

    // DELETE http://localhost:8080/marques/1
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}