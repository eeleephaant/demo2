Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      post "register", to: "auth#register"
      post "login",    to: "auth#login"

      resources :courses, only: [:index]
      resources :applications, only: [:index, :create] do
        resources :reviews, only: [:create]
      end

      namespace :admin do
        post "login", to: "auth#login"
        resources :applications, only: [:index, :update]
      end
    end
  end
end
