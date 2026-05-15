package com.at.yassmine.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.at.yassmine.entity.Marque;

@Repository
public interface MarqueRepository extends JpaRepository<Marque, Long> {
}
