package com.at.yassmine.services;

import com.at.yassmine.entity.Accessoire;
import com.at.yassmine.repository.AccessoireRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccessoireService {

    @Autowired
    private AccessoireRepository repo;

    public List<Accessoire> getAll() {
        return repo.findAll();
    }

    public Accessoire save(Accessoire a) {
        return repo.save(a);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}