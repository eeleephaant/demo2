class Course < ApplicationRecord
  enum :course_type, { motorboat: 0, cruise_liner: 1, yacht: 2 }

  has_many :applications, dependent: :destroy

  validates :title, :course_type, presence: true
end
