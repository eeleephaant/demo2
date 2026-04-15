module Api
  module V1
    class ApplicationsController < BaseController
      before_action :authenticate_user!

      def index
        apps = current_user.applications.includes(:course, :reviews)
        render json: apps.map { |a| application_json(a) }
      end

      def create
        app = current_user.applications.build(application_params)
        app.status = :new_application
        if app.save
          render json: application_json(app), status: :created
        else
          render json: { errors: app.errors.full_messages }, status: :unprocessable_entity
        end
      end

      private

      def application_params
        params.require(:application).permit(:course_id, :start_date, :payment_method)
      end

      def application_json(app)
        {
          id: app.id,
          course: { id: app.course.id, title: app.course.title, course_type: app.course.course_type },
          start_date: app.start_date,
          payment_method: app.payment_method,
          status: app.status,
          reviews: app.reviews.map { |r| { id: r.id, content: r.content } }
        }
      end
    end
  end
end
