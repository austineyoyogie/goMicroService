package main

import (
	"aibuildmicroservice/backend/config/database"
	"aibuildmicroservice/backend/models"
	"aibuildmicroservice/backend/models/products"
	"aibuildmicroservice/backend/server"
	"errors"
	"log"
	"net/http"
	"os"
)

var (
	CD = database.CDriver()
)

func main() {
	models.AutoMigration(CD)
	products.ProductMigration(CD)
	s := server.NewAPIServer(":8080")
	if err := s.Start(); err != nil && errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
		os.Exit(1)
	}
}
