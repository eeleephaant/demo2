module Api
  module V1
    class CoursesController < BaseController
      def index
        courses = Course.all
        render json: courses.map { |c|
          { id: c.id, title: c.title, course_type: c.course_type, description: c.description }
        }
      end
    end
  end
end
