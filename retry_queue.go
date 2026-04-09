package queue

import (
	"context"
	"math"
	"time"
)

type Job struct {
	ID      string
	Payload []byte
	Attempt int
	MaxRetries int
}

type Handler func(ctx context.Context, job Job) error

func ProcessWithRetry(ctx context.Context, job Job, handler Handler) error {
	for job.Attempt <= job.MaxRetries {
		err := handler(ctx, job)
		if err == nil {
			return nil
		}
		backoff := time.Duration(math.Pow(2, float64(job.Attempt))) * time.Second
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(backoff):
		}
		job.Attempt++
	}
	return fmt.Errorf("job %s failed after %d attempts", job.ID, job.MaxRetries)
}
