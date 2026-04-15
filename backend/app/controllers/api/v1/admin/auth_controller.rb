module Api
  module V1
    module Admin
      class AuthController < BaseController
        ADMIN_LOGIN = "Admin26".freeze
        ADMIN_PASSWORD = "Demo20".freeze

        def login
          if params[:login] == ADMIN_LOGIN && params[:password] == ADMIN_PASSWORD
            token = encode_token({ admin: true })
            render json: { token: token }
          else
            render json: { error: "Неверный логин или пароль" }, status: :unauthorized
          end
        end
      end
    end
  end
end
