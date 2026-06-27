from rest_framework.decorators import api_view
from rest_framework.response import Response
from .ml_utils import predict_rating
from .models import Review
import re



def is_invalid_review(text):
    text = text.strip()

    # 1. Empty review
    if len(text) == 0:
        return True

    # 2. Only symbols: "@@@@!!!!***"
    if re.fullmatch(r'[^a-zA-Z0-9]+', text):
        return True

    # 3. Only numbers: "123456"
    if text.isdigit():
        return True

    # 4. Repeated same letter: "aaaaaa", "bbbbbb"
    if re.fullmatch(r'([a-zA-Z])\1{3,}', text):
        return True

    

    return False  



@api_view(['POST'])
def predict_review(request):
    user_review = request.data.get("review")

    if not user_review:
        return Response({"error": "Review text is required"}, status=400)

    # Apply minimal validation
    if is_invalid_review(user_review):
        return Response(
            {"error": "Please enter a meaningful review."},
            status=400
        )

    # Model prediction
    rating = predict_rating(user_review)

    if rating is None:
        return Response({"error": "Could not process review."}, status=400)

    # Save review
    Review.objects.create(text=user_review, predicted_rating=rating)

    return Response({"predicted_rating": rating})
