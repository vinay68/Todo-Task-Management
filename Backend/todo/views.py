from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.status import HTTP_200_OK, HTTP_201_CREATED, HTTP_400_BAD_REQUEST
from .serializer import TaskSerializer
from .models import Task

# Create your views here.
@api_view(['GET','POST'])
def task_list(request):
       if request.method == 'GET':
              tasks = Task.objects.all()
              s_obj = TaskSerializer(tasks,many=True)
              return Response(s_obj.data,status=HTTP_200_OK)
       
       elif request.method == 'POST':
              s_obj = TaskSerializer(data=request.data)
              if s_obj.is_valid() == True:
                     s_obj.save()
                     return Response(s_obj.data,status=HTTP_201_CREATED)
              return Response(s_obj.errors,status=HTTP_400_BAD_REQUEST)


@api_view(['GET','PUT','PATCH','DELETE'])
def task_detail(request,pk):
       if request.method == 'GET':
              task = Task.objects.get(id=pk)
              s_obj = TaskSerializer(task)
              return Response(s_obj.data,status=HTTP_200_OK)

       elif request.method == 'PUT':
              task = Task.objects.get(id=pk)
              s_obj = TaskSerializer(instance=task,data=request.data)
              if s_obj.is_valid() == True:
                     s_obj.save()
                     return Response(s_obj.data,status=HTTP_200_OK)
              return Response(s_obj.errors,status=HTTP_400_BAD_REQUEST)

       elif request.method == 'PATCH':
              task = Task.objects.get(id=pk)
              s_obj = TaskSerializer(instance=task,data=request.data,partial=True)
              if s_obj.is_valid() == True:
                     s_obj.save()
                     return Response(s_obj.data,status=HTTP_200_OK)
              return Response(s_obj.errors,status=HTTP_400_BAD_REQUEST)

       elif request.method == 'DELETE':
              task = Task.objects.get(id=pk)
              task.delete()
              return Response(status=HTTP_200_OK)
