module Api
  module V1
    class BaseController < ApplicationController
      SECRET_KEY = Rails.application.secret_key_base

      private

      def encode_token(payload)
        JWT.encode(payload, SECRET_KEY, "HS256")
      end

      def decode_token(token)
        JWT.decode(token, SECRET_KEY, true, algorithm: "HS256").first
      rescue JWT::DecodeError
        nil
      end

      def current_user
        header = request.headers["Authorization"]
        token = header&.split(" ")&.last
        decoded = decode_token(token)
        @current_user ||= User.find_by(id: decoded&.dig("user_id"))
      end

      def authenticate_user!
        render json: { error: "Не авторизован" }, status: :unauthorized unless current_user
      end
    end
  end
end
