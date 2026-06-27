from django.db import models

class Review(models.Model):
    text = models.TextField()
    predicted_rating = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.text[:40]}... - Rating: {self.predicted_rating}"
