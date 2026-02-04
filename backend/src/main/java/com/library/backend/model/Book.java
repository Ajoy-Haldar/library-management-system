package com.library.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.*;

@Entity
@Table(name = "books")
public class Book {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @Column(nullable = false)
        private String title;

        @Column(nullable = false)
        private String author;

        @Column(unique = true, nullable = false)
        private String isbn;

        @Column(nullable = false)
        private int totalCopies;

        @Column(nullable = false)
        private int availableCopies;

        public Book() {}

        public Book(String title, String author, String isbn, int totalCopies, int availableCopies) {
            this.title = title;
            this.author = author;
            this.isbn = isbn;
            this.totalCopies = totalCopies;
            this.availableCopies = availableCopies;
        }

        public Long getId() { return id; }
        public String getTitle() { return title; }
        public String getAuthor() { return author; }
        public String getIsbn() { return isbn; }
        public int getTotalCopies() { return totalCopies; }
        public int getAvailableCopies() { return availableCopies; }

        public void setTitle(String title) { this.title = title; }
        public void setAuthor(String author) { this.author = author; }
        public void setIsbn(String isbn) { this.isbn = isbn; }
        public void setTotalCopies(int totalCopies) { this.totalCopies = totalCopies; }
        public void setAvailableCopies(int availableCopies) { this.availableCopies = availableCopies; }
    }


