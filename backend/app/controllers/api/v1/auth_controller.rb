module Api
  module V1
    class AuthController < BaseController
      def register
        user = User.new(user_params)
        user.role = :regular
        if user.save
          token = encode_token({ user_id: user.id })
          render json: { token: token, user: user_json(user) }, status: :created
        else
          render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def login
        user = User.find_by(login: params[:login])
        if user&.authenticate(params[:password])
          token = encode_token({ user_id: user.id })
          render json: { token: token, user: user_json(user) }
        else
          render json: { error: "Неверный логин или пароль" }, status: :unauthorized
        end
      end

      private

      def user_params
        params.require(:user).permit(:login, :password, :full_name, :birth_date, :phone, :email)
      end

      def user_json(user)
        { id: user.id, login: user.login, full_name: user.full_name,
          birth_date: user.birth_date, email: user.email, phone: user.phone, role: user.role }
      end
    end
  end
end
