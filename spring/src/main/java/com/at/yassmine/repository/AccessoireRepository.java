package com.at.yassmine.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.at.yassmine.entity.Accessoire;

@Repository
public interface AccessoireRepository extends JpaRepository<Accessoire, Long> {
}