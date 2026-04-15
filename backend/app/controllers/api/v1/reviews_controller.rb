module Api
  module V1
    class ReviewsController < BaseController
      before_action :authenticate_user!

      def create
        app = current_user.applications.find_by(id: params[:application_id])
        return render json: { error: "Заявка не найдена" }, status: :not_found unless app

        review = app.reviews.build(content: params[:review][:content], user: current_user)
        if review.save
          render json: { id: review.id, content: review.content }, status: :created
        else
          render json: { errors: review.errors.full_messages }, status: :unprocessable_entity
        end
      end
    end
  end
end
