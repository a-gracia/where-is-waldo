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

    character = Map.first.characters.where(name: name).first

    distance = ((character.x_coordinate-x_coordinate)**2+(character.y_coordinate-y_coordinate)**2)**0.5

    render json: { found: distance < max_distance, distance: distance }
  end
end
