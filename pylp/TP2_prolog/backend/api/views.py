from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
# We no longer persist predictions, so we don't import the model or serializer
from .rules.reglas import predict_mushroom, train_and_get_rules

@api_view(['GET'])
def health_check(request):
    return Response({'status': 'ok', 'message': 'API is running'})

@api_view(['GET'])
def get_rules_info(request):
    """
    Returns the decision tree rules and model info.
    """
    try:
        results = train_and_get_rules()
        return Response(results)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def predict_mushroom_view(request):
    """
    Predicts mushroom class based on input data (predictions are not persisted).
    """
    data = request.data
    try:
        # 1. Predict
        prediction = predict_mushroom(data)
        
        # 2. We deliberately do not persist predictions anymore.
        # Just return the prediction result and optionally the input data.
        return Response({
            'prediction': prediction,
            'input': data
        })
            
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def get_prediction_history(request):
    """
    Returns the list of all saved predictions.
    """
    try:
        # We no longer persist predictions, so return an empty list or a helpful message
        return Response([])
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
