package service

import "aibuildmicroservice/backend/models"

type WelcomeService interface {
	Find(uint64) (*models.User, error)
}
