class CreateCharacters < ActiveRecord::Migration[8.1]
  def change
    create_table :characters do |t|
      t.references :map, null: false, foreign_key: true
      t.integer :name
      t.float :x_coordinate
      t.float :y_coordinate

      t.timestamps
    end
  end
end
