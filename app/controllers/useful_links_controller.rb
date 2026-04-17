class UsefulLinksController < ApplicationController
  skip_before_action :verify_authenticity_token
  def index
    links = UsefulLink.order(:position)
    render json: links
  end

  def create
    link = UsefulLink.create!(link_params)
    render json: link, status: :created
  end

  def destroy
    UsefulLink.find(params[:id]).destroy
    head :no_content
  end

  private

  def link_params
    params.require(:useful_link).permit(:title, :url, :position)
  end
end
