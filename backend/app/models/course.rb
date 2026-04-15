class Course < ApplicationRecord
  enum :course_type, { qualification: 0, retraining: 1, labor_safety: 2 }

  has_many :applications, dependent: :destroy

  validates :title, :course_type, presence: true
end
