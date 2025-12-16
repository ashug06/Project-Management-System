from django.contrib import admin
from django.urls import path
from django.views.decorators.csrf import csrf_exempt
from graphene_django.views import GraphQLView

urlpatterns = [
    path('admin/', admin.site.urls),
    # This creates the /graphql endpoint. 
    # csrf_exempt is used here to simplify testing for this assignment.
    path("graphql/", csrf_exempt(GraphQLView.as_view(graphiql=True))),
]