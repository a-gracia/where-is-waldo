class HomepageController < ApplicationController
  def index
  end

  def get_world
    map = Map.first
    render json: map, include: :characters
  end
end
