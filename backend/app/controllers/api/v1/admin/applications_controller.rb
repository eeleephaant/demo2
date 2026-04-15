module Api
  module V1
    module Admin
      class ApplicationsController < BaseController
        before_action :authenticate_admin!

        def index
          apps = ::Application.includes(:user, :course)
          render json: apps.map { |a| application_json(a) }
        end

        def update
          app = ::Application.find(params[:id])
          if app.update(status: params[:status])
            render json: application_json(app)
          else
            render json: { errors: app.errors.full_messages }, status: :unprocessable_entity
          end
        end

        private

        def application_json(app)
          {
            id: app.id,
            user: { id: app.user.id, full_name: app.user.full_name, email: app.user.email, phone: app.user.phone },
            course: { id: app.course.id, title: app.course.title, course_type: app.course.course_type },
            start_date: app.start_date,
            payment_method: app.payment_method,
            status: app.status
          }
        end
      end
    end
  end
end
