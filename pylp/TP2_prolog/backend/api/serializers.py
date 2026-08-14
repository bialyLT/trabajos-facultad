from rest_framework import serializers

# No model serializer required because we don't persist predictions anymore.
class DummySerializer(serializers.Serializer):
    # Optionally declare fields for validation if frontend expects them
    predicted_class = serializers.CharField(required=False)
    confidence = serializers.FloatField(required=False)
