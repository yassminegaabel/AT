package com.at.yassmine.controller;

import com.at.yassmine.entity.Accessoire;
import com.at.yassmine.services.AccessoireService; // Vérifie bien l'orthographe du package service
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/accessoires")
@CrossOrigin("*") // Permet à Angular de se connecter plus tard
public class AccessoireController {

    @Autowired
    private AccessoireService service;

    // GET http://localhost:8081/accessoires/all
    @GetMapping("/all")
    public List<Accessoire> getAll() {
        return service.getAll();
    }

    // POST http://localhost:8081/accessoires/add
    @PostMapping("/add")
    public Accessoire add(@RequestBody Accessoire a) {
        return service.save(a);
    }

    // DELETE http://localhost:8081/accessoires/delete/1
    @DeleteMapping("/delete/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}