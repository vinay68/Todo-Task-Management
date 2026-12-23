from django.db import models

# Create your models here.
class Task(models.Model):
    status_choices = [
        ('Pending','Pending'),
        ('Completed','Completed'),
    ]
    title = models.CharField(max_length=200)
    description = models.TextField()
    status = models.CharField(max_length=20,choices=status_choices,default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
