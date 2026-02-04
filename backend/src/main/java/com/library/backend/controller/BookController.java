package com.library.backend.controller;
import com.library.backend.model.Book;
import com.library.backend.service.BookService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "*")
public class BookController {
     private final BookService bookService;

        public BookController(BookService bookService) {
            this.bookService = bookService;
        }

        @GetMapping
        public List<Book> getAllBooks() {
            return bookService.getAllBooks();
        }

        @PostMapping
        public Book addBook(@RequestBody Book book) {
            return bookService.addBook(book);
        }
    }



