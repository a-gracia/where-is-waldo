class HomepageController < ApplicationController
  def index
  end

  def get_world
    map = Map.first
    render json: map
  end

  def check_character
    max_distance = 2

    name = params[:name].downcase
    x_coordinate = params[:x]
    y_coordinate = params[:y]

    character = Map.first.characters.find_by(name: name)

    distance = Math.sqrt((character.x_coordinate-x_coordinate)**2+(character.y_coordinate-y_coordinate)**2)

    render json: { found: distance < max_distance, distance: distance }
  end

  def submit_record
    record = Record.new(record_params)

    render json: { result: record.save }
  end

  private
  def record_params
    params.expect(homepage: [ :name, :time ])
  end
end
