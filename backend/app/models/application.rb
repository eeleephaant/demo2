class Application < ApplicationRecord
  belongs_to :user
  belongs_to :course
  has_many :reviews, dependent: :destroy

  enum :status, { new_application: 0, in_progress: 1, completed: 2 }
  enum :payment_method, { card: 0, bank_transfer: 1, cash: 2 }

  validates :start_date, :payment_method, presence: true
end
