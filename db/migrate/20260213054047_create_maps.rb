class CreateMaps < ActiveRecord::Migration[8.1]
  def change
    create_table :maps do |t|
      t.string :image, null: false
      t.string :name, null: false

      t.timestamps
    end
  end
end
