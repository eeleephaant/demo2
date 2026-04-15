module Api
  module V1
    module Admin
      class BaseController < Api::V1::BaseController
        private

        def authenticate_admin!
          header = request.headers["Authorization"]
          token = header&.split(" ")&.last
          decoded = decode_token(token)
          unless decoded&.dig("admin") == true
            render json: { error: "Доступ запрещён" }, status: :forbidden
          end
        end
      end
    end
  end
end
