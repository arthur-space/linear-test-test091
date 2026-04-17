class DiagramsController < ApplicationController
  def index
    data = Note.all.group_by(&:status).transform_values(&:size)

    render json: data, status: 200
  end
end
