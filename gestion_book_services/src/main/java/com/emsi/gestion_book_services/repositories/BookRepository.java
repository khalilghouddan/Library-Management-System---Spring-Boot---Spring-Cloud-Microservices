package com.emsi.gestion_book_services.repositories;

import com.emsi.gestion_book_services.entities.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
}
