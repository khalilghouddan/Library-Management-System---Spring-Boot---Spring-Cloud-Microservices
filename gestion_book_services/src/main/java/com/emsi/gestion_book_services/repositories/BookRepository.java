package com.emsi.gestion_book_services.repositories;

import com.emsi.gestion_book_services.entities.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
    List<Book> findByTitleContainingIgnoreCase(String keyword);

    List<Book> findByAvailable(Boolean available);
}
