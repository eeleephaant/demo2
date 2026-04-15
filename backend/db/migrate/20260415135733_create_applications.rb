class CreateApplications < ActiveRecord::Migration[8.1]
  def change
    create_table :applications do |t|
      t.references :user, null: false, foreign_key: true
      t.references :course, null: false, foreign_key: true
      t.date :start_date
      t.integer :payment_method
      t.integer :status

      t.timestamps
    end
  end
end
