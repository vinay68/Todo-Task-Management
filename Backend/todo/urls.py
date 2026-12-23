from django.urls import path
from . import views

urlpatterns = [
    path('task/',views.task_list,name='tasklist'),
    path('task/<int:pk>/',views.task_detail,name='taskdetail'),
]