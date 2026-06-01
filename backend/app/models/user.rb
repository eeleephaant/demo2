class User < ApplicationRecord
  has_secure_password

  enum :role, { regular: 0, admin: 1 }

  has_many :applications, dependent: :destroy
  has_many :reviews, dependent: :destroy

  validates :login, presence: true, uniqueness: true,
                    format: { with: /\A[a-zA-Z0-9]{6,}\z/, message: "должен содержать только латинские буквы и цифры, минимум 6 символов" }
  validates :password, length: { minimum: 8 }, if: -> { password.present? }
  validates :full_name, :birth_date, :phone, :email, presence: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }
end
