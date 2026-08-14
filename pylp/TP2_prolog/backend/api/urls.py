from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
# Register your viewsets here:
# router.register(r'examples', views.ExampleViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('health/', views.health_check, name='health-check'),
    path('predict/', views.predict_mushroom_view, name='predict-mushroom'),
    path('rules-info/', views.get_rules_info, name='rules-info'),
    path('predictions/', views.get_prediction_history, name='prediction-history'),
]
