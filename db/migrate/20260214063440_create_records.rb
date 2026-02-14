class CreateRecords < ActiveRecord::Migration[8.1]
  def change
    create_table :records do |t|
      t.string :name
      t.integer :time

      t.timestamps
    end
  end
end
