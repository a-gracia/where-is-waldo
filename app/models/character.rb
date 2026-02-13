class Character < ApplicationRecord
  belongs_to :map
  enum :name, [ :waldo, :wenda, :woof, :wizard, :odlaw ]
end
